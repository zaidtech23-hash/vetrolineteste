import { mockOrdens, mockChecklist } from "@/lib/mock-data";

const statusFilters = [
  { label: "Todas (7)", color: "bg-brand-cyan/10 text-brand-cyan border-brand-cyan/30", active: true },
  { label: "Em campo (2)", color: "bg-brand-yellow/10 text-brand-yellow border-brand-yellow/30" },
  { label: "Produção (1)", color: "bg-brand-cyan/5 text-text-muted border-border-default" },
  { label: "Pendente (1)", color: "bg-text-muted/10 text-text-muted border-border-default" },
  { label: "Concluído (3)", color: "bg-brand-green/5 text-text-muted border-border-default" },
];

const statusTagClass = {
  alert: "tag tag-alert",
  going: "tag tag-going",
  prod: "tag tag-prod",
  done: "tag tag-done",
} as const;

export default function OrdensPage() {
  return (
    <div className="p-4 md:p-6">
      <div className="flex justify-between items-start mb-4 gap-3">
        <div>
          <div className="text-base font-extrabold">Ordens de Serviço</div>
          <div className="text-[0.65rem] text-text-muted mt-0.5">
            4 ativas · 3 concluídas este mês
          </div>
        </div>
        <button className="btn-grad whitespace-nowrap">➕ Nova O.S.</button>
      </div>

      <div className="flex gap-1.5 mb-3 flex-wrap">
        {statusFilters.map((f) => (
          <button
            key={f.label}
            className={`px-3 py-1.5 rounded-md border text-[0.68rem] font-bold transition ${f.color}`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="panel mb-4 overflow-x-auto">
        <table className="w-full">
          <thead className="bg-bg-surface">
            <tr>
              {["O.S.", "Cliente", "Serviço", "Funcionário", "Status", "Vencimento", "Valor", ""].map(
                (h) => (
                  <th
                    key={h}
                    className="text-left text-[0.6rem] font-extrabold text-text-muted uppercase tracking-wide px-3 py-2.5 border-b border-border-default whitespace-nowrap"
                  >
                    {h}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody>
            {mockOrdens.map((o) => (
              <tr
                key={o.os}
                className="border-b border-border-default/20 last:border-0 hover:bg-white/[0.02]"
              >
                <td className="px-3 py-2.5 text-[0.72rem] text-brand-cyan font-bold">{o.os}</td>
                <td className="px-3 py-2.5 text-[0.72rem] font-bold text-text-primary">
                  {o.cliente}
                </td>
                <td className="px-3 py-2.5 text-[0.72rem] text-text-secondary">{o.servico}</td>
                <td className="px-3 py-2.5 text-[0.72rem] text-text-secondary">{o.funcionario}</td>
                <td className="px-3 py-2.5">
                  <span className={statusTagClass[o.status]}>{o.statusLabel}</span>
                </td>
                <td
                  className={`px-3 py-2.5 text-[0.72rem] font-bold ${
                    o.vencColor === "red" ? "text-brand-red" : "text-text-secondary"
                  }`}
                >
                  {o.venc}
                </td>
                <td className="px-3 py-2.5 text-[0.72rem] text-brand-green font-bold">{o.valor}</td>
                <td className="px-3 py-2.5">
                  <button className="text-[0.62rem] font-bold text-text-muted border border-border-default rounded px-2 py-1 hover:border-brand-cyan/50 hover:text-brand-cyan transition whitespace-nowrap">
                    Ver OS
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="panel">
        <div className="panel-head">
          <div className="panel-title">✅ Checklist de Instalação — OS-048 (Ana Rodrigues)</div>
          <div className="panel-act">4 de 6 concluídos</div>
        </div>
        <div className="grid sm:grid-cols-2 px-4 py-3 gap-x-6">
          {mockChecklist.map((c, i) => (
            <div key={i} className="flex items-center gap-2 py-1.5">
              <div
                className={`w-4 h-4 rounded flex items-center justify-center text-[0.6rem] font-bold ${
                  c.done
                    ? "bg-brand-green/20 text-brand-green border border-brand-green/40"
                    : "border border-border-default"
                }`}
              >
                {c.done ? "✓" : ""}
              </div>
              <span
                className={`text-[0.72rem] ${
                  c.done ? "text-text-muted line-through" : "text-text-secondary"
                }`}
              >
                {c.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
