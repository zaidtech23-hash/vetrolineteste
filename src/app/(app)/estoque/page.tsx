import { mockPerfis, mockVidros } from "@/lib/mock-data";

type Material = (typeof mockPerfis)[number];

function MaterialList({
  title,
  items,
  status,
  icon,
}: {
  title: string;
  items: Material[];
  status: string;
  icon: string;
}) {
  return (
    <div className="panel">
      <div className="panel-head">
        <div className="panel-title">{title}</div>
        <div className={`text-[0.62rem] font-bold ${status.includes("⚠️") ? "text-brand-yellow" : "text-brand-green"}`}>
          {status}
        </div>
      </div>
      <div>
        {items.map((m) => (
          <div
            key={m.code}
            className="flex items-center gap-3 px-4 py-2.5 border-b border-border-default/30 last:border-0"
          >
            <div
              className={`w-1.5 h-1.5 rounded-full ${
                m.status === "ok" ? "bg-brand-green" : "bg-brand-yellow"
              }`}
            />
            <div className="text-base">{icon}</div>
            <div className="flex-1 min-w-0">
              <div className="text-[0.72rem] font-bold truncate">{m.name}</div>
              <div className="text-[0.55rem] text-text-muted">{m.code}</div>
            </div>
            <div className="text-right">
              <div
                className={`font-display font-bold text-lg leading-none ${
                  m.status === "ok" ? "text-brand-green" : "text-brand-yellow"
                }`}
              >
                {m.qty}
              </div>
              <div className="text-[0.55rem] text-text-muted">{m.unit}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function EstoquePage() {
  return (
    <div className="p-4 md:p-6">
      <div className="flex justify-between items-start mb-4 gap-3">
        <div>
          <div className="text-base font-extrabold">Estoque & Materiais</div>
          <div className="text-[0.65rem] text-text-muted mt-0.5">Última atualização: hoje</div>
        </div>
        <button className="btn-grad whitespace-nowrap">+ Entrada de Material</button>
      </div>

      <div className="grid md:grid-cols-2 gap-3 mb-3">
        <MaterialList
          title="🔩 Perfis de Alumínio"
          items={mockPerfis}
          status="⚠️ 1 em falta"
          icon="🔩"
        />
        <MaterialList title="🪟 Vidros" items={mockVidros} status="✓ Tudo OK" icon="🪟" />
      </div>

      <div className="panel">
        <div className="panel-head">
          <div className="panel-title">✂️ Controle de Corte — OS-047 (Marcos Pereira)</div>
          <div className="panel-act">Zero Desperdício</div>
        </div>
        <div className="grid grid-cols-3 px-4 py-5 text-center">
          <div>
            <div className="font-display font-bold text-2xl text-brand-cyan">3,6m</div>
            <div className="text-[0.6rem] text-text-muted mt-1">Material Cortado</div>
          </div>
          <div className="border-x border-border-default/40">
            <div className="font-display font-bold text-2xl text-brand-green">2,4m</div>
            <div className="text-[0.6rem] text-text-muted mt-1">Sobra para Reuso</div>
          </div>
          <div>
            <div className="font-display font-bold text-2xl text-brand-yellow">0%</div>
            <div className="text-[0.6rem] text-text-muted mt-1">Desperdício</div>
          </div>
        </div>
      </div>
    </div>
  );
}
