"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";

const features = [
  { icon: "📋", text: "Ordens de serviço digitais" },
  { icon: "⚡", text: "Orçamento profissional em segundos" },
  { icon: "✂️", text: "Controle de corte e estoque" },
  { icon: "💰", text: "Financeiro completo" },
  { icon: "📱", text: "App do funcionário em campo" },
];

export default function LoginPage() {
  const router = useRouter();
  const [role, setRole] = useState<"chefe" | "funcionario">("chefe");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    if (!isSupabaseConfigured()) {
      router.push("/dashboard");
      return;
    }

    const supabase = createClient();
    const { error: authError } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);

    if (authError) {
      setError(authError.message);
      return;
    }
    router.push("/dashboard");
  }

  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-5xl bg-bg-card border border-border-default rounded-2xl overflow-hidden grid md:grid-cols-2 shadow-[0_24px_60px_#00000060] animate-fadeUp">
        <div className="p-8 md:p-12 bg-gradient-to-br from-bg-surface to-bg-card border-b md:border-b-0 md:border-r border-border-default">
          <div className="font-display text-3xl font-bold tracking-[3px] bg-brand-grad bg-clip-text text-transparent">
            VetroLine
          </div>
          <div className="text-text-muted text-sm mt-1 tracking-wide">
            Sistema de Gestão de Esquadrias
          </div>

          <ul className="mt-8 space-y-3">
            {features.map((f) => (
              <li key={f.text} className="flex items-center gap-3 text-sm text-text-secondary">
                <div className="w-9 h-9 rounded-lg bg-brand-cyan/10 border border-brand-cyan/20 flex items-center justify-center text-base">
                  {f.icon}
                </div>
                {f.text}
              </li>
            ))}
          </ul>
        </div>

        <form onSubmit={handleSubmit} className="p-8 md:p-12">
          <h3 className="text-xl font-extrabold mb-1">Bem-vindo de volta</h3>
          <p className="text-text-muted text-xs mb-6">
            Selecione seu perfil e entre no sistema
          </p>

          <div className="grid grid-cols-2 gap-3 mb-5">
            {(["chefe", "funcionario"] as const).map((r) => {
              const active = role === r;
              return (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRole(r)}
                  className={`p-4 rounded-xl border text-center transition ${
                    active
                      ? "bg-brand-cyan/10 border-brand-cyan text-brand-cyan"
                      : "bg-bg-panel border-border-default text-text-muted hover:border-brand-cyan/30"
                  }`}
                >
                  <div className="text-2xl mb-1">{r === "chefe" ? "👔" : "👷"}</div>
                  <div className="text-xs font-bold">
                    {r === "chefe" ? "Chefe / Gestor" : "Funcionário"}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="space-y-3 mb-5">
            <div>
              <label className="label-dark mb-1 block">E-mail</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seu@email.com"
                className="input-dark"
              />
            </div>
            <div>
              <label className="label-dark mb-1 block">Senha</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="input-dark"
              />
            </div>
          </div>

          {error && (
            <div className="text-brand-red text-xs mb-3 bg-brand-red/10 border border-brand-red/20 rounded-lg px-3 py-2">
              {error}
            </div>
          )}

          {!isSupabaseConfigured() && (
            <div className="text-brand-yellow text-[0.65rem] mb-3 bg-brand-yellow/10 border border-brand-yellow/20 rounded-lg px-3 py-2">
              ⚠️ Supabase não configurado — login fake ativo. Preencha o .env.local
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="btn-grad w-full py-3 text-sm disabled:opacity-50"
          >
            {loading ? "Entrando..." : "Entrar no Sistema →"}
          </button>
        </form>
      </div>
    </main>
  );
}
