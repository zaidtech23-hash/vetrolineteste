"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type Item = {
  href: string;
  icon: string;
  label: string;
  badge?: string;
};

const sections: { title: string; items: Item[] }[] = [
  {
    title: "Principal",
    items: [
      { href: "/dashboard", icon: "🏠", label: "Início" },
      { href: "/ordens", icon: "📋", label: "Ordens", badge: "3" },
      { href: "/agenda", icon: "📅", label: "Agenda" },
    ],
  },
  {
    title: "Comercial",
    items: [
      { href: "/orcamentos", icon: "💰", label: "Orçamentos" },
      { href: "/clientes", icon: "👥", label: "Clientes" },
    ],
  },
  {
    title: "Operação",
    items: [
      { href: "/estoque", icon: "📦", label: "Estoque" },
      { href: "/funcionarios", icon: "👷", label: "Funcionários" },
      { href: "/financeiro", icon: "💳", label: "Financeiro" },
      { href: "/relatorios", icon: "📊", label: "Relatórios" },
    ],
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex w-[195px] bg-bg-surface border-r border-border-default flex-col flex-shrink-0">
      <div className="px-4 py-3.5 border-b border-border-default">
        <Link
          href="/dashboard"
          className="font-display text-xl font-bold tracking-[2px] bg-brand-grad bg-clip-text text-transparent"
        >
          VetroLine
        </Link>
      </div>

      <nav className="flex-1 px-2 py-2 overflow-y-auto">
        {sections.map((section) => (
          <div key={section.title}>
            <div className="text-[0.55rem] font-extrabold text-[#1e3050] tracking-[2px] uppercase px-2.5 pt-2.5 pb-1">
              {section.title}
            </div>
            {section.items.map((item) => {
              const active = pathname === item.href || pathname?.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2 px-2.5 py-2 rounded-lg text-xs font-semibold mb-px transition ${
                    active
                      ? "bg-brand-cyan/10 text-brand-cyan border border-brand-cyan/20"
                      : "text-text-muted hover:text-text-subtle hover:bg-white/5 border border-transparent"
                  }`}
                >
                  <span className="text-[0.85rem]">{item.icon}</span>
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="ml-auto bg-brand-red text-white text-[0.55rem] font-extrabold px-1.5 rounded-full">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      <div className="px-4 py-3 border-t border-border-default flex items-center gap-2">
        <div className="w-7 h-7 rounded-full bg-brand-grad flex items-center justify-center text-[0.65rem] font-extrabold text-bg-base">
          MR
        </div>
        <div>
          <div className="text-[0.72rem] font-bold leading-tight">Marcos</div>
          <div className="text-[0.58rem] text-text-muted">Administrador</div>
        </div>
      </div>
    </aside>
  );
}
