/**
 * Elphino Puzzle Collection rules.
 *
 * Pure, framework-free logic so the same rules run on the server (real scans)
 * and in the public demo. All reward thresholds are configurable here.
 */

export const PIECES_PER_THEME = 8;

export type RewardKind =
  | "CHOOSE_REMAINING" // customer may pick the exact pieces they are missing
  | "FREE_FINAL_PIECE" // the last missing piece is free
  | "THEME_COMPLETE" // hamper + fashion journey invitation
  | "NEXT_THEME_DISCOUNT" // flat discount on all 8 pieces of the next theme
  | "DUPLICATE_CREDIT"; // store credit for a repeated piece

export interface RewardRules {
  piecesPerTheme: number;
  /** Unique pieces needed before the customer can choose the rest. */
  chooseRemainingAt: number;
  /** Unique pieces needed before the final piece becomes free. */
  freeFinalPieceAt: number;
  /** Flat discount (percent) on the next full theme after completing one. */
  nextThemeDiscountPercent: number;
  /** Extra discount (percent) when the customer bought the 5th, 6th and 7th pieces in one order. */
  finishingBundleBonusPercent: number;
  /** Store credit in USD for each duplicate piece. */
  duplicateCreditUsd: number;
}

export const DEFAULT_RULES: RewardRules = {
  piecesPerTheme: PIECES_PER_THEME,
  chooseRemainingAt: 6,
  freeFinalPieceAt: 7,
  nextThemeDiscountPercent: 20,
  finishingBundleBonusPercent: 5,
  duplicateCreditUsd: 5,
};

export interface ThemeProgress {
  /** Unique piece positions owned, 1..piecesPerTheme. */
  owned: number[];
  /** Number of duplicate pieces scanned for this theme. */
  duplicates: number;
  /** True when pieces 5, 6 and 7 were bought together in one order. */
  boughtFinishingBundle?: boolean;
}

export interface ProgressSummary {
  ownedCount: number;
  missing: number[];
  canChooseRemaining: boolean;
  finalPieceFree: boolean;
  complete: boolean;
  nextThemeDiscountPercent: number;
  duplicateCreditUsd: number;
  rewards: RewardKind[];
}

export function summarize(progress: ThemeProgress, rules: RewardRules = DEFAULT_RULES): ProgressSummary {
  const owned = [...new Set(progress.owned)].filter((p) => p >= 1 && p <= rules.piecesPerTheme);
  const missing: number[] = [];
  for (let p = 1; p <= rules.piecesPerTheme; p++) if (!owned.includes(p)) missing.push(p);

  const ownedCount = owned.length;
  const complete = missing.length === 0;
  const canChooseRemaining = !complete && ownedCount >= rules.chooseRemainingAt;
  const finalPieceFree = !complete && ownedCount >= rules.freeFinalPieceAt;

  const rewards: RewardKind[] = [];
  if (canChooseRemaining) rewards.push("CHOOSE_REMAINING");
  if (finalPieceFree) rewards.push("FREE_FINAL_PIECE");
  let nextThemeDiscountPercent = 0;
  if (complete) {
    rewards.push("THEME_COMPLETE", "NEXT_THEME_DISCOUNT");
    nextThemeDiscountPercent =
      rules.nextThemeDiscountPercent + (progress.boughtFinishingBundle ? rules.finishingBundleBonusPercent : 0);
  }
  const duplicateCreditUsd = progress.duplicates * rules.duplicateCreditUsd;
  if (duplicateCreditUsd > 0) rewards.push("DUPLICATE_CREDIT");

  return {
    ownedCount,
    missing,
    canChooseRemaining,
    finalPieceFree,
    complete,
    nextThemeDiscountPercent,
    duplicateCreditUsd,
    rewards,
  };
}

/**
 * Pick the piece for a newly scanned QR code. Every position has an equal
 * chance, so duplicates are possible (and are converted to store credit).
 * `randomInt` must be cryptographically secure on the server.
 */
export function drawPiece(randomInt: (maxExclusive: number) => number, rules: RewardRules = DEFAULT_RULES): number {
  return randomInt(rules.piecesPerTheme) + 1;
}

export interface ScanOutcome {
  position: number;
  isDuplicate: boolean;
  progress: ThemeProgress;
  summary: ProgressSummary;
  /** Rewards that became available because of this scan. */
  newlyUnlocked: RewardKind[];
}

export function applyScan(
  progress: ThemeProgress,
  position: number,
  rules: RewardRules = DEFAULT_RULES,
): ScanOutcome {
  const before = summarize(progress, rules);
  const isDuplicate = progress.owned.includes(position);
  const next: ThemeProgress = isDuplicate
    ? { ...progress, duplicates: progress.duplicates + 1 }
    : { ...progress, owned: [...progress.owned, position].sort((a, b) => a - b) };
  const summary = summarize(next, rules);
  const newlyUnlocked = summary.rewards.filter((r) => r === "DUPLICATE_CREDIT" ? isDuplicate : !before.rewards.includes(r));
  return { position, isDuplicate, progress: next, summary, newlyUnlocked };
}
