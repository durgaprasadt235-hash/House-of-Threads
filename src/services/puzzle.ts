import { Prisma, RewardStatus, RewardType } from "@prisma/client";
import { db } from "@/lib/db";
import { hashQrToken, secureRandomInt } from "@/lib/puzzle/qr";
import { applyScan, DEFAULT_RULES, drawPiece, type RewardKind, type RewardRules } from "@/lib/puzzle/rules";

export class ScanError extends Error {
  constructor(
    public code: "NOT_FOUND" | "INACTIVE" | "EXPIRED" | "ALREADY_REDEEMED" | "NOT_CONFIGURED",
    message: string,
  ) {
    super(message);
  }
}

const REWARD_TYPE: Record<RewardKind, RewardType> = {
  CHOOSE_REMAINING: RewardType.CHOOSE_REMAINING,
  FREE_FINAL_PIECE: RewardType.FREE_FINAL_PIECE,
  THEME_COMPLETE: RewardType.THEME_COMPLETE,
  NEXT_THEME_DISCOUNT: RewardType.NEXT_THEME_DISCOUNT,
  DUPLICATE_CREDIT: RewardType.DUPLICATE_CREDIT,
};

/**
 * Redeem a QR code printed on an Elphino product.
 *
 * The piece is NOT decided when the tag is printed. It is drawn with a
 * cryptographically secure RNG the first time the code is scanned, inside a
 * transaction that locks the QR row, so nobody (staff included) can know in
 * advance which puzzle a product unlocks, and a code can only be used once.
 */
export async function redeemQrCode(token: string, userId: string, rules: RewardRules = DEFAULT_RULES) {
  const tokenHash = hashQrToken(token);

  return db.$transaction(
    async (tx) => {
      const rows = await tx.$queryRaw<{ id: string }[]>`
        SELECT id FROM "QRCode" WHERE "tokenHash" = ${tokenHash} FOR UPDATE`;
      if (rows.length === 0) throw new ScanError("NOT_FOUND", "This code is not recognized.");

      const qr = await tx.qRCode.findUniqueOrThrow({ where: { id: rows[0].id } });
      if (!qr.isActive) throw new ScanError("INACTIVE", "This code is not active.");
      if (qr.expiresAt && qr.expiresAt < new Date()) throw new ScanError("EXPIRED", "This code has expired.");
      if (qr.redeemedAt) throw new ScanError("ALREADY_REDEEMED", "This code has already been used.");
      if (!qr.puzzleId) throw new ScanError("NOT_CONFIGURED", "This product is not part of a puzzle theme.");

      const pieces = await tx.puzzlePiece.findMany({
        where: { puzzleId: qr.puzzleId },
        orderBy: { position: "asc" },
      });
      if (pieces.length !== rules.piecesPerTheme) {
        throw new ScanError("NOT_CONFIGURED", "This theme is not fully set up yet.");
      }

      const [owned, duplicates] = await Promise.all([
        tx.customerPuzzleProgress.findMany({
          where: { userId, puzzleId: qr.puzzleId },
          include: { piece: { select: { position: true } } },
        }),
        tx.puzzleDuplicate.count({ where: { userId, puzzleId: qr.puzzleId } }),
      ]);

      const position = drawPiece(secureRandomInt, rules);
      const piece = pieces.find((p) => p.position === position)!;
      const outcome = applyScan({ owned: owned.map((o) => o.piece.position), duplicates }, position, rules);

      await tx.qRCode.update({
        where: { id: qr.id },
        data: { pieceId: piece.id, redeemedAt: new Date(), redeemedById: userId },
      });

      if (outcome.isDuplicate) {
        await tx.puzzleDuplicate.create({
          data: { userId, puzzleId: qr.puzzleId, pieceId: piece.id, qrCodeId: qr.id },
        });
      } else {
        await tx.customerPuzzleProgress.create({
          data: {
            userId,
            puzzleId: qr.puzzleId,
            pieceId: piece.id,
            qrCodeId: qr.id,
            orderItemId: qr.orderItemId,
          },
        });
      }

      for (const kind of outcome.newlyUnlocked) {
        const value =
          kind === "DUPLICATE_CREDIT"
            ? rules.duplicateCreditUsd
            : kind === "NEXT_THEME_DISCOUNT"
              ? outcome.summary.nextThemeDiscountPercent
              : 0;
        await tx.reward.create({
          data: {
            userId,
            puzzleId: qr.puzzleId,
            type: REWARD_TYPE[kind],
            name: kind,
            points: value,
            status: RewardStatus.AVAILABLE,
            availableAt: new Date(),
          },
        });
      }

      return {
        theme: qr.puzzleId,
        piece: { id: piece.id, name: piece.name, imageUrl: piece.imageUrl, position },
        isDuplicate: outcome.isDuplicate,
        summary: outcome.summary,
        newlyUnlocked: outcome.newlyUnlocked,
      };
    },
    { isolationLevel: Prisma.TransactionIsolationLevel.Serializable },
  );
}
