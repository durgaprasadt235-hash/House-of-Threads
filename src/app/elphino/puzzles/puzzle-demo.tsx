"use client";

import { useMemo, useState } from "react";
import { applyScan, DEFAULT_RULES, drawPiece, summarize, type ThemeProgress } from "@/lib/puzzle/rules";

const THEMES = [
  { slug: "desert-sunset", name: "Desert Sunset", art: "linear-gradient(135deg,#f97316 0%,#db2777 45%,#7c3aed 100%)" },
  { slug: "neon-rodeo", name: "Neon Rodeo", art: "linear-gradient(135deg,#22d3ee 0%,#a3e635 50%,#facc15 100%)" },
  { slug: "midnight-diner", name: "Midnight Diner", art: "linear-gradient(135deg,#0f172a 0%,#be123c 55%,#fbbf24 100%)" },
];

const COLS = 4;
const ROWS = 2;
const empty = (): ThemeProgress => ({ owned: [], duplicates: 0 });

type Log = { id: number; text: string; tone: "new" | "dup" | "reward" };

export default function PuzzleDemo() {
  const [themeIdx, setThemeIdx] = useState(0);
  const [state, setState] = useState<Record<string, ThemeProgress>>({});
  const [lastPiece, setLastPiece] = useState<number | null>(null);
  const [log, setLog] = useState<Log[]>([]);
  const theme = THEMES[themeIdx];
  const progress = state[theme.slug] ?? empty();
  const summary = useMemo(() => summarize(progress), [progress]);

  function push(text: string, tone: Log["tone"]) {
    setLog((l) => [{ id: Date.now() + Math.random(), text, tone }, ...l].slice(0, 8));
  }

  function record(position: number, how: "scan" | "choose" | "free") {
    const out = applyScan(progress, position);
    setState((s) => ({ ...s, [theme.slug]: out.progress }));
    setLastPiece(position);
    if (out.isDuplicate) push(`Piece ${position} again. Added $${DEFAULT_RULES.duplicateCreditUsd} store credit.`, "dup");
    else push(how === "free" ? `Free final piece ${position} claimed.` : how === "choose" ? `You picked piece ${position}.` : `New piece unlocked: piece ${position}.`, "new");
    for (const r of out.newlyUnlocked) {
      if (r === "CHOOSE_REMAINING") push("Reward: you can now choose your exact missing pieces.", "reward");
      if (r === "FREE_FINAL_PIECE") push("Reward: your final piece is free.", "reward");
      if (r === "THEME_COMPLETE") push("Theme complete. Gift hamper on the way, and you're invited to the weekly Fashion Journey.", "reward");
      if (r === "NEXT_THEME_DISCOUNT") push(`Flat ${out.summary.nextThemeDiscountPercent}% off all 8 pieces of your next theme.`, "reward");
    }
  }

  const scan = () => record(drawPiece((n) => Math.floor(Math.random() * n)), "scan");
  const reset = () => {
    setState((s) => ({ ...s, [theme.slug]: empty() }));
    setLastPiece(null);
    setLog([]);
  };

  return (
    <main className="min-h-screen bg-[#fff8ef] text-stone-950">
      <section className="mx-auto max-w-6xl px-6 py-10 sm:px-10">
        <header className="flex flex-wrap items-baseline justify-between gap-4">
          <p className="text-sm font-black uppercase tracking-[0.3em]">Elphino</p>
          <p className="text-xs uppercase tracking-[0.2em] text-stone-500">Puzzle Collection · Interactive demo</p>
        </header>

        <div className="mt-12 max-w-3xl">
          <h1 className="text-4xl font-black leading-[1.02] tracking-tight sm:text-6xl">
            Every piece hides a puzzle. Collect all 8.
          </h1>
          <p className="mt-5 text-lg leading-8 text-stone-700">
            Each Elphino product carries a unique QR code. Scan it and one of 8 pieces in that theme is revealed, and nobody
            knows which one until you scan. Complete the theme to unlock rewards and share your story.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Themes">
          {THEMES.map((t, i) => (
            <button
              key={t.slug}
              role="tab"
              aria-selected={i === themeIdx}
              onClick={() => { setThemeIdx(i); setLastPiece(null); }}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${i === themeIdx ? "border-stone-950 bg-stone-950 text-white" : "border-stone-300 bg-white hover:border-stone-950"}`}
            >
              {t.name} <span className="opacity-60">{(state[t.slug]?.owned.length ?? 0)}/8</span>
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <div className="grid grid-cols-4 gap-2 rounded-2xl bg-white p-3 shadow-sm ring-1 ring-stone-200">
              {Array.from({ length: 8 }, (_, i) => {
                const pos = i + 1;
                const has = progress.owned.includes(pos);
                const x = (i % COLS) / (COLS - 1) * 100;
                const y = Math.floor(i / COLS) / (ROWS - 1) * 100;
                return (
                  <div
                    key={pos}
                    className={`relative aspect-square overflow-hidden rounded-lg transition-all duration-500 ${lastPiece === pos ? "ring-4 ring-stone-950" : ""}`}
                    style={has ? { backgroundImage: theme.art, backgroundSize: `${COLS * 100}% ${ROWS * 100}%`, backgroundPosition: `${x}% ${y}%` } : undefined}
                  >
                    {!has && (
                      <div className="flex h-full items-center justify-center bg-stone-100 text-2xl font-black text-stone-300">?</div>
                    )}
                    <span className={`absolute left-2 top-2 text-xs font-bold ${has ? "text-white" : "text-stone-400"}`}>{pos}</span>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <button
                onClick={scan}
                disabled={summary.complete}
                className="rounded-full bg-stone-950 px-6 py-3 text-sm font-bold text-white transition hover:bg-stone-800 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Buy a product and scan its QR
              </button>
              <button onClick={reset} className="rounded-full border border-stone-300 px-6 py-3 text-sm font-semibold hover:border-stone-950">
                Reset theme
              </button>
            </div>

            {summary.canChooseRemaining && (
              <div className="mt-6 rounded-2xl border-2 border-dashed border-stone-950 p-5">
                <p className="font-bold">
                  {summary.finalPieceFree ? "One piece left, and it's on us." : "You've earned the right to choose."}
                </p>
                <p className="mt-1 text-sm text-stone-600">
                  {summary.finalPieceFree
                    ? "Claim your final piece for free."
                    : "Buy the exact pieces you're missing. No more guessing."}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {summary.missing.map((p) => (
                    <button
                      key={p}
                      onClick={() => record(p, summary.finalPieceFree ? "free" : "choose")}
                      className="rounded-full bg-[#ffd84d] px-4 py-2 text-sm font-bold hover:bg-[#ffcc00]"
                    >
                      {summary.finalPieceFree ? `Claim piece ${p} free` : `Buy piece ${p}`}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {summary.complete && (
              <div className="mt-6 rounded-2xl bg-stone-950 p-6 text-white">
                <p className="text-xs uppercase tracking-[0.25em] text-stone-400">Theme complete</p>
                <p className="mt-2 text-2xl font-black">{theme.name} is yours.</p>
                <ul className="mt-4 space-y-1 text-sm text-stone-300">
                  <li>Gift hamper shipped with your next order</li>
                  <li>Flat {summary.nextThemeDiscountPercent}% off all 8 pieces of your next theme</li>
                  <li>Invitation to share your 8-piece story in the weekly Fashion Journey</li>
                </ul>
              </div>
            )}
          </div>

          <aside className="space-y-6">
            <div className="rounded-2xl bg-white p-5 ring-1 ring-stone-200">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-stone-500">Your progress</p>
              <p className="mt-2 text-5xl font-black">{summary.ownedCount}<span className="text-2xl text-stone-400">/8</span></p>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-stone-100">
                <div className="h-full bg-stone-950 transition-all" style={{ width: `${(summary.ownedCount / 8) * 100}%` }} />
              </div>
              {summary.duplicateCreditUsd > 0 && (
                <p className="mt-3 text-sm text-stone-600">Store credit from repeats: ${summary.duplicateCreditUsd}</p>
              )}
            </div>

            <div className="rounded-2xl bg-white p-5 ring-1 ring-stone-200">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-stone-500">Reward ladder</p>
              <ol className="mt-3 space-y-3 text-sm">
                {[
                  [DEFAULT_RULES.chooseRemainingAt, "Choose your exact missing pieces"],
                  [DEFAULT_RULES.freeFinalPieceAt, "Final piece free"],
                  [8, "Gift hamper, next-theme discount and Fashion Journey feature"],
                ].map(([n, label]) => (
                  <li key={label as string} className={`flex gap-3 ${summary.ownedCount >= (n as number) ? "font-bold" : "text-stone-500"}`}>
                    <span className="w-10 shrink-0">{n}/8</span>
                    <span>{label}</span>
                  </li>
                ))}
                <li className="flex gap-3 text-stone-500"><span className="w-10 shrink-0">Repeat</span><span>${DEFAULT_RULES.duplicateCreditUsd} store credit</span></li>
              </ol>
            </div>

            <div className="rounded-2xl bg-white p-5 ring-1 ring-stone-200" aria-live="polite">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-stone-500">Activity</p>
              {log.length === 0 ? (
                <p className="mt-3 text-sm text-stone-500">Scan your first product to begin.</p>
              ) : (
                <ul className="mt-3 space-y-2 text-sm">
                  {log.map((l) => (
                    <li key={l.id} className={l.tone === "reward" ? "font-semibold" : l.tone === "dup" ? "text-stone-500" : ""}>{l.text}</li>
                  ))}
                </ul>
              )}
            </div>
          </aside>
        </div>

        <p className="mt-14 border-t border-stone-300 pt-5 text-xs text-stone-500">
          Demo only. Pieces are drawn randomly in your browser. In the live store, each piece is assigned securely on the
          server at first scan, and every code works once. Elphino is a brand of The Outfit Co.
        </p>
      </section>
    </main>
  );
}
