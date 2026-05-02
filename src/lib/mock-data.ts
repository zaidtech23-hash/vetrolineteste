export const mockServicosHoje = [
  { id: 1, name: "Box vidro — Rua das Flores, 45", who: "João Silva · 09:30", status: "done" as const, tag: "Feito ✓" },
  { id: 2, name: "Esquadria alumínio — Av. Central, 210", who: "Pedro Santos · em campo", status: "going" as const, tag: "Em campo" },
  { id: 3, name: "Janela PVC — Condomínio Sol", who: "Carlos Lima · vence hoje!", status: "alert" as const, tag: "Urgente" },
  { id: 4, name: "Porta correr — Av. Brasil, 320", who: "Roberto Oliveira · amanhã", status: "wait" as const, tag: "Produção" },
];

export const mockFuncionarios = [
  { initials: "JS", name: "João Silva", task: "3 feitos hoje", online: true, color: "wa1" },
  { initials: "PS", name: "Pedro Santos", task: "Em campo agora", online: true, color: "wa2" },
  { initials: "CL", name: "Carlos Lima", task: "1 pendente", online: false, color: "wa3" },
  { initials: "RO", name: "Roberto Oliveira", task: "Produção", online: true, color: "wa4" },
];

export const mockOrdens = [
  { os: "OS-047", cliente: "Marcos Pereira", servico: "Janela + Porta de Correr", funcionario: "Carlos Lima", status: "alert" as const, statusLabel: "🚨 Urgente", venc: "Hoje", vencColor: "red", valor: "R$4.200" },
  { os: "OS-048", cliente: "Ana Rodrigues", servico: "Box Banheiro 8mm", funcionario: "Roberto Oliveira", status: "going" as const, statusLabel: "Em campo", venc: "28/04", vencColor: "default", valor: "R$1.850" },
  { os: "OS-049", cliente: "Loja Moda Sul", servico: "Porta Automática", funcionario: "Pedro Santos", status: "prod" as const, statusLabel: "Produção", venc: "02/05", vencColor: "default", valor: "R$8.900" },
  { os: "OS-050", cliente: "Pedro Souza", servico: "Fachada Alumínio", funcionario: "João Silva", status: "done" as const, statusLabel: "Concluído ✓", venc: "25/04", vencColor: "default", valor: "R$12.500" },
];

export const mockChecklist = [
  { text: "Medição no local confirmada", done: true },
  { text: "Material separado no estoque", done: true },
  { text: "Foto antes da instalação", done: true },
  { text: "Instalação do box", done: true },
  { text: "Silicone e acabamentos", done: false },
  { text: "Foto depois da instalação", done: false },
];

export const mockPerfis = [
  { code: "ALU-001", name: "Perfil 6m — Linha Suprema", qty: 24, unit: "barras", status: "ok" as const },
  { code: "ALU-002", name: "Perfil 6m — Linha Gold III", qty: 4, unit: "barras", status: "low" as const },
  { code: "ALU-015", name: "Perfil Trilho de Embutir", qty: 12, unit: "barras", status: "ok" as const },
];

export const mockVidros = [
  { code: "VID-001", name: "Vidro Temperado 6mm Incolor", qty: 18, unit: "m²", status: "ok" as const },
  { code: "VID-003", name: "Vidro Mini Boreal 4mm", qty: 9, unit: "m²", status: "ok" as const },
  { code: "VID-005", name: "Vidro Jateado 6mm", qty: 3, unit: "m²", status: "low" as const },
];

export const mockEntradas = [
  { desc: "✅ Obra — Marcos Pereira", date: "27/04", value: "+R$ 4.200" },
  { desc: "✅ Obra — Pedro Souza", date: "25/04", value: "+R$ 12.500" },
  { desc: "✅ Sinal — Ana Rodrigues", date: "22/04", value: "+R$ 925" },
  { desc: "✅ Obra — Condomínio Sol", date: "20/04", value: "+R$ 16.400" },
];

export const mockSaidas = [
  { desc: "🔩 Alumínio — Fornecedor X", date: "26/04", value: "−R$ 3.200" },
  { desc: "👷 Salário — Carlos Alves", date: "25/04", value: "−R$ 3.800" },
  { desc: "🍽️ Alimentação equipe", date: "25/04", value: "−R$ 280" },
  { desc: "🪟 Vidros temperados", date: "23/04", value: "−R$ 5.100" },
];

export const mockProdutos = [
  {
    icon: "🪟",
    name: "Janela Maxim-ar — 1 módulo 45/90",
    detail: "Linha Suprema · Preto · Vidro mini boreal 4mm · 600×600",
    price: "R$ 550,33",
    cost: "custo: R$ 228,49",
  },
  {
    icon: "🚪",
    name: "Porta de Correr / 5 folhas sequencial",
    detail: "Linha Gold III · Incolor · Temperado jateado 6mm · 5000×2500",
    price: "R$ 7.561,81",
    cost: "custo: R$ 4.232,50",
  },
];
