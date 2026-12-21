"use client";

import { Check, Gift, QrCode, RotateCcw, Sparkles } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";

import type { PuzzleTheme } from "@/data/puzzle-themes";
import { applyScan, DEFAULT_RULES, drawPiece, summarize, type ThemeProgress } from "@/lib/puzzle/rules";

const STORAGE_KEY = "elphino-puzzle-preview-v1";
const empty = (): ThemeProgress => ({ owned: [], duplicates: 0 });

type Note = { id: number; text: string; tone: "piece" | "repeat" | "reward" };

export function PuzzleTracker({ themes, initialTheme, autoScan }: { themes: PuzzleTheme[]; initialTheme?: string; autoScan?: boolean }) {
  const [themeSlug, setThemeSlug] = useState(themes.some((t) => t.slug === initialTheme) ? initialTheme! : themes[0].slug);
  const [state, setState] = useState<Record<string, ThemeProgress>>({});
  const [notes, setNotes] = useState<Note[]>([]);
  const [fresh, setFresh] = useState<number | null>(null);
  const [loaded, setLoaded] = useState(false);
  const theme = themes.find((t) => t.slug === themeSlug) ?? themes[0];
  const progress = state[theme.slug] ?? empty();
  const summary = useMemo(() => summarize(progress), [progress]);

  useEffect(() => {
    // Hydrate from localStorage after mount (not available during server render).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    try { const saved = localStorage.getItem(STORAGE_KEY); if (saved) setState(JSON.parse(saved)); } catch {}
    setLoaded(true);
  }, []);
  useEffect(() => { if (loaded) try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {} }, [state, loaded]);

  const record = (position: number, how: "scan" | "choose" | "free") => {
    const current = state[theme.slug] ?? empty();
    const out = applyScan(current, position);
    setState((s) => ({ ...s, [theme.slug]: out.progress }));
    setFresh(position);
    const add: Note[] = [];
    const piece = theme.pieces[position - 1];
    if (out.isDuplicate) add.push({ id: Math.random(), text: `Piece ${position} again. $${DEFAULT_RULES.duplicateCreditUsd} store credit added.`, tone: "repeat" });
    else add.push({ id: Math.random(), text: how === "free" ? `Final piece ${position} claimed free: ${piece?.name ?? ""}.` : how === "choose" ? `You chose piece ${position}: ${piece?.name ?? ""}.` : `Scanned. You unlocked piece ${position}: ${piece?.name ?? ""}.`, tone: "piece" });
    for (const r of out.newlyUnlocked) {
      if (r === "CHOOSE_REMAINING") add.push({ id: Math.random(), text: "Six pieces. You can now choose your exact missing pieces.", tone: "reward" });
      if (r === "FREE_FINAL_PIECE") add.push({ id: Math.random(), text: "Seven pieces. Your final piece is free.", tone: "reward" });
      if (r === "THEME_COMPLETE") add.push({ id: Math.random(), text: `${theme.name} complete. Gift hamper unlocked and an invitation to the weekly Fashion Journey.`, tone: "reward" });
      if (r === "NEXT_THEME_DISCOUNT") add.push({ id: Math.random(), text: `${out.summary.nextThemeDiscountPercent}% off all 8 pieces of your next theme.`, tone: "reward" });
    }
    setNotes((n) => [...add.reverse(), ...n].slice(0, 6));
  };

  const scan = () => record(drawPiece((n) => { const a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] % n; }), "scan");
  const reset = () => { setState((s) => ({ ...s, [theme.slug]: empty() })); setNotes([]); setFresh(null); };

  const autoScanned = useRef(false);
  useEffect(() => {
    if (!autoScan || !loaded || autoScanned.current) return;
    autoScanned.current = true;
    // A QR landing (?scan=1) reveals one piece as soon as saved progress has loaded.
    // eslint-disable-next-line react-hooks/set-state-in-effect, react-hooks/exhaustive-deps
    scan();
  }, [autoScan, loaded]);

  const ladder = [
    { at: 6, title: "Choose your finish", copy: "Pick the exact pieces you're missing." , done: summary.ownedCount >= 6 },
    { at: 7, title: "Final piece free", copy: "Your 8th piece is on us.", done: summary.ownedCount >= 7 },
    { at: 8, title: "Theme complete", copy: `Gift hamper, ${DEFAULT_RULES.nextThemeDiscountPercent}% off your next theme and the Fashion Journey.`, done: summary.complete },
  ];

  return (
    <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr]">
      <div>
        <div aria-label="Choose a theme" className="flex flex-wrap gap-2" role="tablist">
          {themes.map((t) => {
            const count = summarize(state[t.slug] ?? empty()).ownedCount;
            return (
              <button aria-selected={t.slug === theme.slug} className={`min-h-11 border px-4 text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors ${t.slug === theme.slug ? "border-[#e9b85f] bg-[#e9b85f] text-black" : "border-white/25 text-white/80 hover:border-[#e9b85f] hover:text-white"}`} key={t.slug} onClick={() => { setThemeSlug(t.slug); setFresh(null); }} role="tab" type="button">
                {t.name} <span className="ml-1 tabular-nums opacity-70">{count}/8</span>
              </button>
            );
          })}
        </div>

        <div className="relative mt-6 grid aspect-[8/5] grid-cols-4 grid-rows-2 gap-1 bg-black p-1">
          {theme.pieces.map((piece) => {
            const owned = progress.owned.includes(piece.position);
            const col = (piece.position - 1) % 4;
            const row = Math.floor((piece.position - 1) / 4);
            const chooseable = !owned && summary.canChooseRemaining;
            const content = (
              <>
                <span aria-hidden="true" className={`absolute inset-0 bg-cover transition-[opacity,filter] duration-700 ${owned ? "opacity-100" : "opacity-15 grayscale"}`} style={{ backgroundImage: `url(${theme.art})`, backgroundSize: "400% 200%", backgroundPosition: `${(col / 3) * 100}% ${row * 100}%` }} />
                {!owned ? <span className="relative font-serif text-3xl text-white/70 sm:text-4xl">{piece.position}</span> : null}
                {owned ? <span className="absolute right-1.5 top-1.5 grid size-6 place-items-center rounded-full bg-[#e9b85f] text-black"><Check aria-hidden="true" className="size-3.5" /></span> : null}
                {fresh === piece.position ? <span aria-hidden="true" className="absolute inset-0 animate-pulse ring-2 ring-inset ring-[#e9b85f]" /> : null}
              </>
            );
            return chooseable ? (
              <button aria-label={summary.finalPieceFree ? `Claim piece ${piece.position} free` : `Choose piece ${piece.position}`} className="relative grid place-items-center overflow-hidden outline-none ring-[#e9b85f] hover:ring-2 hover:ring-inset focus-visible:ring-2 focus-visible:ring-inset" key={piece.position} onClick={() => record(piece.position, summary.finalPieceFree ? "free" : "choose")} type="button">{content}</button>
            ) : (
              <div aria-label={owned ? `Piece ${piece.position} unlocked` : `Piece ${piece.position} locked`} className="relative grid place-items-center overflow-hidden" key={piece.position} role="img">{content}</div>
            );
          })}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button className="inline-flex min-h-12 items-center gap-3 bg-[#e9b85f] px-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-black transition-colors hover:bg-[#f3cb7f] disabled:opacity-40" disabled={summary.complete} onClick={scan} type="button"><QrCode aria-hidden="true" className="size-4" /> Scan a tag</button>
          <button className="inline-flex min-h-12 items-center gap-2 border border-white/25 px-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/80 hover:border-white hover:text-white" onClick={reset} type="button"><RotateCcw aria-hidden="true" className="size-4" /> Reset</button>
          <p className="text-sm text-white/65" aria-live="polite">
            {summary.complete ? `${theme.name} complete.` : summary.finalPieceFree ? "Tap your last piece to claim it free." : summary.canChooseRemaining ? "Tap any missing piece to choose it." : `${summary.ownedCount} of 8 pieces`}
            {summary.duplicateCreditUsd > 0 ? ` · $${summary.duplicateCreditUsd} credit` : ""}
          </p>
        </div>
        <p className="mt-3 text-xs leading-5 text-white/55">Preview mode: &ldquo;Scan a tag&rdquo; simulates the QR code on an Elphino tag, and progress is saved on this device only. When tags ship, pieces are linked to your Elphino account.</p>
      </div>

      <div>
        <ol className="space-y-3">
          {ladder.map((step) => (
            <li className={`flex gap-4 border p-5 transition-colors ${step.done ? "border-[#e9b85f] bg-[#e9b85f]/10" : "border-white/15"}`} key={step.at}>
              <span className={`grid size-10 shrink-0 place-items-center rounded-full font-serif text-lg ${step.done ? "bg-[#e9b85f] text-black" : "border border-white/25 text-white/80"}`}>{step.done ? <Check aria-hidden="true" className="size-4" /> : step.at}</span>
              <span><span className="block text-sm font-semibold uppercase tracking-[0.14em] text-white">{step.at} of 8 · {step.title}</span><span className="mt-1 block text-sm leading-6 text-white/65">{step.copy}</span></span>
            </li>
          ))}
        </ol>
        {summary.complete ? (
          <div className="mt-4 border border-[#e9b85f] p-5">
            <p className="flex items-center gap-2 font-serif text-2xl text-[#f3cb7f]"><Gift aria-hidden="true" className="size-5" /> You did it.</p>
            <p className="mt-2 text-sm leading-6 text-white/75">Share photos of your 8 pieces and the places behind them to be considered for this week&apos;s Fashion Journey.</p>
            <Link className="mt-4 inline-flex min-h-11 items-center text-[11px] font-semibold uppercase tracking-[0.18em] text-[#e9b85f] underline underline-offset-4" href="/contact">Submit your journey</Link>
          </div>
        ) : null}
        <ul aria-live="polite" className="mt-4 space-y-2">
          {notes.map((note) => (
            <li className={`flex items-start gap-2 text-sm leading-6 ${note.tone === "reward" ? "text-[#f3cb7f]" : note.tone === "repeat" ? "text-white/60" : "text-white/85"}`} key={note.id}>
              <Sparkles aria-hidden="true" className="mt-1 size-3.5 shrink-0" />{note.text}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
