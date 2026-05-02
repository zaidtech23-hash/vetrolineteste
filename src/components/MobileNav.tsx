"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/dashboard", icon: "🏠", label: "Início" },
  { href: "/ordens", icon: "📋", label: "Ordens" },
  { href: "/orcamentos", icon: "💰", label: "Orçar" },
  { href: "/estoque", icon: "📦", label: "Estoque" },
  { href: "/financeiro", icon: "💳", label: "Caixa" },
];

export function MobileNav() {
  const pathname = usePathname();

  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 bg-bg-surface border-t border-border-default flex justify-around z-50 pb-[env(safe-area-inset-bottom)]">
      {items.map((item) => {
        const active = pathname === item.href || pathname?.startsWith(`${item.href}/`);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex flex-col items-center gap-0.5 py-2 px-2 flex-1 text-[0.6rem] font-bold transition ${
              active ? "text-brand-cyan" : "text-text-muted"
            }`}
          >
            <span className="text-base">{item.icon}</span>
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
