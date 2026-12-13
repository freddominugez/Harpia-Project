// Ordem de vitrine: o que a curadoria publicou por último aparece primeiro.
// Tecnologia usa `adicionado_em`; Business usa `revisado_em`, entregue aqui como `curadoria_em`.
export const DIAS_DE_NOVIDADE = 30;

export const dataCuradoria = (item) => item?.curadoria_em || item?.adicionado_em || "";

/** Mais recente primeiro. Empates mantêm a ordem recebida (Array.sort é estável). */
export const porCuradoria = (itens) => [...itens].sort((a, b) => dataCuradoria(b).localeCompare(dataCuradoria(a)));

export function ehNovidade(item, hoje = new Date(), dias = DIAS_DE_NOVIDADE) {
  const t = Date.parse(`${dataCuradoria(item)}T12:00:00Z`);
  return Number.isFinite(t) && t <= hoje.getTime() + 86400000 && t >= hoje.getTime() - dias * 86400000;
}

/** Itens que entraram nos últimos `dias`, do mais novo ao mais antigo. Lista vazia quando não há novidade. */
export const novidades = (itens, quantos = 6, hoje = new Date(), dias = DIAS_DE_NOVIDADE) =>
  porCuradoria(itens).filter((i) => ehNovidade(i, hoje, dias)).slice(0, quantos);

/** Novidades primeiro; se faltarem, completa com a seleção de reserva, sem repetir. */
export function comReserva(novos, reserva, quantos, chave = (i) => i.id) {
  const vistos = new Set(novos.map(chave));
  return [...novos, ...reserva.filter((i) => !vistos.has(chave(i)))].slice(0, quantos);
}
