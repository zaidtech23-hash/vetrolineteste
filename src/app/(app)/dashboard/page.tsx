import Link from "next/link";
import { mockServicosHoje, mockFuncionarios } from "@/lib/mock-data";

const stats = [
  { icon: "📋", value: "12", label: "Serviços hoje", color: "text-brand-cyan", bar: "bg-brand-cyan" },
  { icon: "✅", value: "8", label: "Concluídos", color: "text-brand-green", bar: "bg-brand-green" },
  { icon: "💰", value: "R$34k", label: "Faturado no mês", color: "text-brand-yellow", bar: "bg-brand-yellow" },
  { icon: "⚠️", value: "3", label: "Alertas", color: "text-brand-red", bar: "bg-brand-red" },
];

const dotClass = {
  done: "bg-brand-green",
  going: "bg-brand-yellow animate-blink",
  wait: "bg-text-muted",
  alert: "bg-brand-red animate-blink",
} as const;

const tagClass = {
  done: "tag tag-done",
  going: "tag tag-going",
  wait: "tag tag-prod",
  alert: "tag tag-alert",
} as const;

const avatarColors = {
  wa1: "bg-brand-cyan/20 text-brand-cyan",
  wa2: "bg-brand-green/20 text-brand-green",
  wa3: "bg-brand-yellow/20 text-brand-yellow",
  wa4: "bg-brand-red/20 text-brand-red",
} as const;

const quickActions = [
  { icon: "📋", label: "Mandar Serviço pro Funcionário", href: "/ordens" },
  { icon: "💰", label: "Fazer Orçamento PDF", href: "/orcamentos" },
  { icon: "✂️", label: "Calcular Corte Alumínio", href: "/estoque" },
  { icon: "🧾", label: "Emitir Nota Fiscal", href: "#" },
];

export default function DashboardPage() {
  return (
    <div className="p-4 md:p-6">
      <div className="flex justify-between items-start mb-5 gap-3">
        <div>
          <div className="text-base md:text-lg font-extrabold">
            Olá, <span className="text-brand-cyan">Marcos</span> 👋
          </div>
          <div className="text-[0.65rem] text-text-muted mt-0.5">
            Segunda-feira, 27 de Abril de 2026
          </div>
        </div>
        <Link href="/ordens" className="btn-grad whitespace-nowrap">
          ➕ Nova Ordem
        </Link>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 mb-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="bg-bg-panel border border-border-default rounded-xl p-3 relative overflow-hidden"
          >
            <div className={`absolute top-0 inset-x-0 h-0.5 ${s.bar}`} />
            <div className="text-base mb-1">{s.icon}</div>
            <div className={`font-display font-bold text-2xl leading-none ${s.color}`}>
              {s.value}
            </div>
            <div className="text-[0.6rem] text-text-muted mt-1 font-semibold">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-[1.4fr_1fr] gap-3 mb-3">
        <div className="panel">
          <div className="panel-head">
            <div className="panel-title">📋 Serviços do Dia</div>
            <Link href="/ordens" className="panel-act">
              Ver todos →
            </Link>
          </div>
          <div className="panel-body">
            {mockServicosHoje.map((svc) => (
              <div
                key={svc.id}
                className="flex items-center gap-2 py-2 border-b border-border-default/30 last:border-0"
              >
                <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${dotClass[svc.status]}`} />
                <div className="flex-1 min-w-0">
                  <div className="text-[0.7rem] font-bold truncate">{svc.name}</div>
                  <div className="text-[0.6rem] text-text-muted">{svc.who}</div>
                </div>
                <div className={tagClass[svc.status]}>{svc.tag}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="panel">
          <div className="panel-head">
            <div className="panel-title">👷 Funcionários</div>
            <div className="panel-act">Gerenciar →</div>
          </div>
          <div className="panel-body">
            {mockFuncionarios.map((f) => (
              <div
                key={f.initials}
                className="flex items-center gap-2 py-2 border-b border-border-default/30 last:border-0"
              >
                <div
                  className={`w-7 h-7 rounded-lg flex items-center justify-center text-[0.65rem] font-extrabold ${
                    avatarColors[f.color as keyof typeof avatarColors]
                  }`}
                >
                  {f.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[0.72rem] font-bold">{f.name}</div>
                  <div className="text-[0.6rem] text-text-muted">{f.task}</div>
                </div>
                <div
                  className={`w-1.5 h-1.5 rounded-full ${
                    f.online ? "bg-brand-green" : "bg-text-muted"
                  }`}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
        {quickActions.map((a) => (
          <Link
            key={a.label}
            href={a.href}
            className="bg-bg-panel border border-border-default rounded-xl px-2 py-3 text-center hover:border-brand-cyan/40 transition"
          >
            <span className="text-lg block mb-1">{a.icon}</span>
            <div className="text-[0.6rem] font-bold text-text-secondary leading-tight">
              {a.label}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
