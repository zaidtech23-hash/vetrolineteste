"use client";

import { useState } from "react";
import { mockProdutos } from "@/lib/mock-data";

export default function OrcamentosPage() {
  const [pay, setPay] = useState<"pix" | "boleto" | "cartao">("pix");

  return (
    <div className="p-4 md:p-6">
      <div className="flex flex-col sm:flex-row justify-between sm:items-start mb-4 gap-3">
        <div>
          <div className="text-base font-extrabold">
            Novo Orçamento{" "}
            <span className="text-[0.65rem] text-text-muted font-normal">— ORC-2026-013</span>
          </div>
          <div className="text-[0.65rem] text-text-muted mt-0.5">Criado em 27/04/2026</div>
        </div>
        <div className="flex gap-2">
          <button className="btn-outline-cyan">🖨️ Gerar PDF</button>
          <button className="btn-grad">✓ Salvar e Criar O.S.</button>
        </div>
      </div>

      <div className="grid lg:grid-cols-[1fr_280px] gap-3">
        <div className="space-y-3">
          <div className="panel">
            <div className="panel-head">
              <div className="panel-title">📋 Dados do Cliente</div>
            </div>
            <div className="px-4 py-3 grid sm:grid-cols-2 gap-3">
              <div>
                <label className="label-dark mb-1 block">Cliente *</label>
                <input className="input-dark" defaultValue="Fulano da Silva" />
              </div>
              <div>
                <label className="label-dark mb-1 block">Telefone</label>
                <input className="input-dark" defaultValue="(49) 99999-0000" />
              </div>
              <div className="sm:col-span-2">
                <label className="label-dark mb-1 block">Endereço da Obra</label>
                <input className="input-dark" placeholder="Rua, número, bairro..." />
              </div>
              <div>
                <label className="label-dark mb-1 block">Validade</label>
                <input className="input-dark" type="date" defaultValue="2026-05-10" />
              </div>
              <div>
                <label className="label-dark mb-1 block">Prazo de Entrega</label>
                <input className="input-dark" placeholder="Ex: 15 dias úteis" />
              </div>
            </div>
          </div>

          <div className="panel">
            <div className="panel-head">
              <div className="panel-title">🪟 Produtos / Serviços</div>
            </div>
            <div className="px-4 py-3 space-y-2">
              {mockProdutos.map((p) => (
                <div
                  key={p.name}
                  className="bg-bg-panel border border-border-default rounded-xl p-3 grid grid-cols-[40px_1fr_auto] gap-3 items-center"
                >
                  <div className="w-10 h-10 bg-border-default rounded-lg flex items-center justify-center text-xl">
                    {p.icon}
                  </div>
                  <div className="min-w-0">
                    <div className="text-[0.72rem] font-extrabold truncate">{p.name}</div>
                    <div className="text-[0.6rem] text-text-muted truncate">{p.detail}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-display font-bold text-base text-brand-green">
                      {p.price}
                    </div>
                    <div className="text-[0.55rem] text-text-muted">{p.cost}</div>
                  </div>
                </div>
              ))}
              <button className="w-full border border-dashed border-border-default text-text-muted hover:border-brand-cyan/40 hover:text-brand-cyan text-xs font-bold py-3 rounded-xl transition">
                + Adicionar produto ou serviço
              </button>
            </div>
          </div>
        </div>

        <div>
          <div className="panel sticky top-4 p-4">
            <div className="text-xs font-extrabold mb-3">📊 Resumo</div>
            <div className="space-y-2 text-xs">
              <Row label="Subtotal produtos" value="R$ 8.112,14" />
              <Row label="Mão de obra" value="R$ 500,00" />
              <Row label="Desconto" value="— R$ 0,00" valueClass="text-brand-red" />
              <div className="border-t border-border-default mt-2 pt-2 flex justify-between items-center">
                <span className="font-bold">Total</span>
                <span className="font-display font-bold text-lg text-brand-cyan">R$ 8.612,14</span>
              </div>
            </div>

            <div className="text-[0.62rem] font-extrabold text-text-muted uppercase tracking-wide mt-4 mb-2">
              Forma de Pagamento
            </div>
            <div className="grid grid-cols-3 gap-1.5 mb-3">
              {(["pix", "boleto", "cartao"] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => setPay(m)}
                  className={`text-[0.65rem] font-bold py-1.5 rounded border transition ${
                    pay === m
                      ? "bg-brand-cyan/15 text-brand-cyan border-brand-cyan/40"
                      : "bg-bg-panel border-border-default text-text-muted hover:text-text-subtle"
                  }`}
                >
                  {m === "pix" ? "Pix" : m === "boleto" ? "Boleto" : "Cartão"}
                </button>
              ))}
            </div>

            <button className="btn-grad w-full py-2.5 mb-2">🖨️ Gerar PDF Profissional</button>
            <button
              className="w-full py-2.5 rounded-lg text-bg-base text-xs font-extrabold"
              style={{ background: "linear-gradient(135deg,#06d6a0,#059669)" }}
            >
              ✓ Criar Ordem de Serviço
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Row({
  label,
  value,
  valueClass,
}: {
  label: string;
  value: string;
  valueClass?: string;
}) {
  return (
    <div className="flex justify-between text-text-secondary">
      <span>{label}</span>
      <span className={valueClass}>{value}</span>
    </div>
  );
}
