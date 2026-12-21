"use client";

import { useState } from "react";

import { BotanicaProductCard, type BotanicaCardProduct } from "./botanica-product-card";

export type BotanicaItem = BotanicaCardProduct & { theme: string; category: string };

const themes = [
  { name: "Tropical Leaf", note: "Monstera and palm, drawn large." },
  { name: "Pine Forest", note: "A treeline rising from the hem." },
  { name: "Tree Rings", note: "Growth, time, resilience." },
];
const categories = [
  { value: "Round Necks", label: "Round Neck" },
  { value: "Shirts", label: "Shirts" },
  { value: "Hoodies", label: "Hoodies" },
];

function Chip({ active, label, onClick }: { active: boolean; label: string; onClick: () => void }) {
  return <button aria-pressed={active} className={`inline-flex min-h-11 items-center border px-4 text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors ${active ? "border-black bg-black text-white" : "border-black/20 hover:border-black"}`} onClick={onClick} type="button">{label}</button>;
}

export function BotanicaBrowser({ items }: { items: BotanicaItem[] }) {
  const [theme, setTheme] = useState("All");
  const [category, setCategory] = useState("All");
  const visibleThemes = themes.filter((item) => theme === "All" || item.name === theme);

  return (
    <div>
      <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div aria-label="Filter by theme" className="flex flex-wrap gap-2" role="group">
          <Chip active={theme === "All"} label="All themes" onClick={() => setTheme("All")} />
          {themes.map((item) => <Chip active={theme === item.name} key={item.name} label={item.name} onClick={() => setTheme(item.name)} />)}
        </div>
        <div aria-label="Filter by category" className="flex flex-wrap gap-2" role="group">
          <Chip active={category === "All"} label="All pieces" onClick={() => setCategory("All")} />
          {categories.map((item) => <Chip active={category === item.value} key={item.value} label={item.label} onClick={() => setCategory(item.value)} />)}
        </div>
      </div>

      {visibleThemes.map((item, themeIndex) => {
        const products = categories
          .filter((cat) => category === "All" || cat.value === category)
          .flatMap((cat) => items.filter((product) => product.theme === item.name && product.category === cat.value));
        if (products.length === 0) return null;
        return (
          <section aria-labelledby={`theme-${themeIndex}`} className="mt-12" key={item.name}>
            <div className="flex flex-col gap-1 border-b border-black/15 pb-3 sm:flex-row sm:items-baseline sm:justify-between">
              <h2 className="font-serif text-3xl sm:text-4xl" id={`theme-${themeIndex}`}>{item.name}</h2>
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-black/50">{item.note}</p>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((product, index) => <BotanicaProductCard key={product.id} priority={themeIndex === 0 && index < 3} product={product} />)}
            </div>
          </section>
        );
      })}
    </div>
  );
}
