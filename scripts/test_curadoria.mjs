import test from "node:test";
import assert from "node:assert/strict";
import { comReserva, dataCuradoria, ehNovidade, novidades, porCuradoria } from "../src/lib/curadoria.mjs";

const hoje = new Date("2026-12-13T15:00:00Z");
const itens = [
  { id: "antigo", adicionado_em: "2026-10-12" },
  { id: "ontem", adicionado_em: "2026-12-12" },
  { id: "business", curadoria_em: "2026-12-13" },
  { id: "sem-data" },
];

test("a curadoria mais recente vem primeiro nos dois ambientes", () => {
  assert.deepEqual(porCuradoria(itens).map((i) => i.id), ["business", "ontem", "antigo", "sem-data"]);
  assert.equal(itens[0].id, "antigo", "a lista original não muda");
});

test("novidade exige data válida dentro da janela", () => {
  assert.deepEqual(novidades(itens, 6, hoje).map((i) => i.id), ["business", "ontem"]);
  assert.equal(ehNovidade({ adicionado_em: "2027-02-01" }, hoje), false);
  assert.equal(dataCuradoria({}), "");
});

test("sem novidade a vitrine usa a reserva, sem repetir item", () => {
  assert.deepEqual(comReserva([], [{ id: "a" }, { id: "b" }], 1).map((i) => i.id), ["a"]);
  assert.deepEqual(comReserva([{ id: "a" }], [{ id: "a" }, { id: "b" }, { id: "c" }], 2).map((i) => i.id), ["a", "b"]);
});
