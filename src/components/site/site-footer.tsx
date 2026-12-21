import Link from "next/link";

import { Monogram } from "@/components/home/monogram";

const groups = [
  { title: "Shop", links: [["Elphino Men", "/elphino/collections"], ["Elphino Women", "/elphino/women"], ["Puzzle Collection", "/elphino/puzzle"], ["Theme Concepts", "/elphino/designer-themes"], ["The Walker Company", "/walker"]] },
  { title: "Customer care", links: [["Help Center", "/help"], ["Shipping", "/shipping"], ["Returns", "/returns"], ["Size Guide", "/size-guide"]] },
  { title: "Company", links: [["About Us", "/about"], ["Contact Us", "/contact"], ["Stories", "/#stories"], ["Virtual Try-On", "/try-on"]] },
  { title: "Legal", links: [["Terms & Conditions", "/terms"], ["Privacy Policy", "/privacy"], ["Cookie Policy", "/cookies"]] },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#050606] px-6 py-12 text-white/70 sm:px-10 lg:px-14">
      <div className="mx-auto grid max-w-[1500px] gap-10 md:grid-cols-[1.4fr_3fr]">
        <div><Monogram /><p className="mt-4 max-w-56 text-xs uppercase leading-5 tracking-[0.18em]">One house. Two identities.<br />Endless expression.</p></div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {groups.map((group) => <div key={group.title}><h2 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white">{group.title}</h2><ul className="mt-4 space-y-1 text-xs">{group.links.map(([label, href]) => <li key={label}><Link className="inline-flex min-h-11 items-center lg:min-h-8 transition-colors hover:text-[#e9b85f]" href={href}>{label}</Link></li>)}</ul></div>)}
        </div>
      </div>
      <div className="mx-auto mt-10 flex max-w-[1500px] items-center justify-between border-t border-white/10 pt-6 text-[10px] uppercase tracking-[0.18em]"><span>© {new Date().getFullYear()} The Outfit Co.</span><Link className="transition-colors hover:text-[#e9b85f]" href="/contact">Contact</Link></div>
    </footer>
  );
}
