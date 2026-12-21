/**
 * Elphino Puzzle Collection rules.
 *
 * Pure, framework-free logic so the same rules can run on the server (real QR
 * scans) and in the browser. All reward values are configurable here.
 */

export const PIECES_PER_THEME = 8;

export type RewardKind = "CHOOSE_REMAINING" | "FREE_FINAL_PIECE" | "THEME_COMPLETE" | "NEXT_THEME_DISCOUNT" | "DUPLICATE_CREDIT";

export interface RewardRules {
  piecesPerTheme: number;
  /** Unique pieces owned before the customer may choose the exact missing pieces. */
  chooseRemainingAt: number;
  /** Unique pieces owned before the final piece becomes free. */
  freeFinalPieceAt: number;
  /** Percent off the next theme's 8 pieces after completing a theme. */
  nextThemeDiscountPercent: number;
  /** Extra percent added to the next-theme discount when pieces 5, 6 and 7 were bought in one order. */
  finishingBundleBonusPercent: number;
  /** Percent off when all 8 pieces of a theme are bought together in one order. */
  fullSetDiscountPercent: number;
  /** Store credit in USD for each repeated piece. */
  duplicateCreditUsd: number;
}

export const DEFAULT_RULES: RewardRules = {
  piecesPerTheme: PIECES_PER_THEME,
  chooseRemainingAt: 6,
  freeFinalPieceAt: 7,
  nextThemeDiscountPercent: 20,
  finishingBundleBonusPercent: 5,
  fullSetDiscountPercent: 30,
  duplicateCreditUsd: 5,
};

export interface ThemeProgress {
  owned: number[];
  duplicates: number;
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
    nextThemeDiscountPercent = rules.nextThemeDiscountPercent + (progress.boughtFinishingBundle ? rules.finishingBundleBonusPercent : 0);
  }
  const duplicateCreditUsd = progress.duplicates * rules.duplicateCreditUsd;
  if (duplicateCreditUsd > 0) rewards.push("DUPLICATE_CREDIT");
  return { ownedCount, missing, canChooseRemaining, finalPieceFree, complete, nextThemeDiscountPercent, duplicateCreditUsd, rewards };
}

/** Pick the piece for a newly scanned QR code. Each position is equally likely. */
export function drawPiece(randomInt: (maxExclusive: number) => number, rules: RewardRules = DEFAULT_RULES): number {
  return randomInt(rules.piecesPerTheme) + 1;
}

export interface ScanOutcome {
  position: number;
  isDuplicate: boolean;
  progress: ThemeProgress;
  summary: ProgressSummary;
  newlyUnlocked: RewardKind[];
}

export function applyScan(progress: ThemeProgress, position: number, rules: RewardRules = DEFAULT_RULES): ScanOutcome {
  const before = summarize(progress, rules);
  const isDuplicate = progress.owned.includes(position);
  const next: ThemeProgress = isDuplicate ? { ...progress, duplicates: progress.duplicates + 1 } : { ...progress, owned: [...progress.owned, position].sort((a, b) => a - b) };
  const summary = summarize(next, rules);
  const newlyUnlocked = summary.rewards.filter((r) => (r === "DUPLICATE_CREDIT" ? isDuplicate : !before.rewards.includes(r)));
  return { position, isDuplicate, progress: next, summary, newlyUnlocked };
}

/** Price of a full 8-piece set bought together, after the full-set discount. */
export function fullSetPrice(piecePrices: number[], rules: RewardRules = DEFAULT_RULES) {
  const subtotal = piecePrices.reduce((sum, price) => sum + price, 0);
  const total = Math.round(subtotal * (100 - rules.fullSetDiscountPercent)) / 100;
  return { subtotal, total, saved: Math.round((subtotal - total) * 100) / 100 };
}
