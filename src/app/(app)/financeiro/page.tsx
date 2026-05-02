import { mockEntradas, mockSaidas } from "@/lib/mock-data";

const stats = [
  { icon: "💰", value: "R$34k", label: "Total Recebido", color: "text-brand-green", bar: "bg-brand-green" },
  { icon: "💸", value: "R$18k", label: "Total Gasto", color: "text-brand-red", bar: "bg-brand-red" },
  { icon: "📈", value: "R$16k", label: "Lucro · Margem 47%", color: "text-brand-cyan", bar: "bg-brand-cyan" },
];

function FluxoTable({
  title,
  color,
  rows,
}: {
  title: string;
  color: string;
  rows: { desc: string; date: string; value: string }[];
}) {
  return (
    <div className="panel">
      <div className="panel-head">
        <div className={`panel-title ${color}`}>{title}</div>
        <div className="panel-act">Ver todas →</div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-bg-surface">
            <tr>
              {["Descrição", "Data", "Valor"].map((h) => (
                <th
                  key={h}
                  className="text-left text-[0.6rem] font-extrabold text-text-muted uppercase tracking-wide px-3 py-2 border-b border-border-default"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.desc} className="border-b border-border-default/20 last:border-0">
                <td className="px-3 py-2 text-[0.72rem] text-text-secondary">{r.desc}</td>
                <td className="px-3 py-2 text-[0.72rem] text-text-secondary whitespace-nowrap">
                  {r.date}
                </td>
                <td
                  className={`px-3 py-2 text-[0.72rem] font-bold whitespace-nowrap ${
                    r.value.startsWith("+") ? "text-brand-green" : "text-brand-red"
                  }`}
                >
                  {r.value}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function FinanceiroPage() {
  return (
    <div className="p-4 md:p-6">
      <div className="flex justify-between items-start mb-4 gap-3">
        <div>
          <div className="text-base font-extrabold">Financeiro — Abril 2026</div>
          <div className="text-[0.65rem] text-text-muted mt-0.5">Última atualização: hoje</div>
        </div>
        <button className="btn-grad whitespace-nowrap">+ Lançar Gasto</button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-3">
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

      <div className="grid md:grid-cols-2 gap-3">
        <FluxoTable title="↑ Entradas" color="text-brand-green" rows={mockEntradas} />
        <FluxoTable title="↓ Saídas" color="text-brand-red" rows={mockSaidas} />
      </div>
    </div>
  );
}
