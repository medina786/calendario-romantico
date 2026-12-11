// Pruebas de comportamiento del script real con DOM/almacenamiento en memoria.
// No sustituyen una revisión visual en un teléfono; verifican el inicio y bloqueo.
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const C = require('../assets/calendario.js');
const fuente = fs.readFileSync(path.join(__dirname, '../assets/app.js'), 'utf8');
const html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');

function pagina({ prueba = false, guardado = new Map(), busqueda = '', bloqueado = false, ahoraInicial = new Date('2026-12-13T14:15:16.789-06:00').getTime() } = {}) {
  let ahora = ahoraInicial;
  class Elemento {
    constructor() { this.children = []; this.handlers = {}; this.attributes = {}; this.style = { setProperty() {} }; this.classList = { add() {}, remove() {} }; this.textContent = ''; this.innerHTML = ''; this.open = false; this.paused = true; }
    append(...hijos) { this.children.push(...hijos); }
    replaceChildren(...hijos) { this.children = hijos; }
    querySelector(selector) { this.partes ||= {}; return this.partes[selector] ||= new Elemento(); }
    addEventListener(nombre, callback) { this.handlers[nombre] = callback; }
    setAttribute(k, v) { this.attributes[k] = String(v); }
    focus() {} scrollIntoView() {} remove() {}
    showModal() { this.open = true; }
    close() { this.open = false; this.handlers.close?.(); }
    async click() { await this.handlers.click?.({ target: this }); }
  }
  const ids = new Map([...html.matchAll(/id="([^"]+)"/g)].map(m => [m[1], new Elemento()]));
  const intervalos = [];
  const doc = { body: new Elemento(), hidden: false, title: '', createElement: () => new Elemento(), querySelectorAll: () => [], addEventListener() {}, getElementById(id) { if (!ids.has(id)) throw new Error(`Falta el nodo ${id}`); return ids.get(id); } };
  const storage = {
    getItem(k) { if (bloqueado) throw new Error(); return guardado.get(k) ?? null; },
    setItem(k, v) { if (bloqueado) throw new Error(); guardado.set(k, String(v)); },
    removeItem(k) { if (bloqueado) throw new Error(); guardado.delete(k); }
  };
  vm.runInNewContext(fuente.replace('const MODO_PRUEBA = true;', `const MODO_PRUEBA = ${prueba};`), {
    Calendario: { ...C, disponibles: (inicio, valor = ahora) => C.disponibles(inicio, valor) }, document: doc, localStorage: storage,
    window: { matchMedia: () => ({ matches: true }), addEventListener() {} },
    navigator: {}, location: { search: busqueda }, URLSearchParams,
    Date: class extends Date { static now() { return ahora; } },
    setTimeout: () => 0, clearTimeout() {}, setInterval: fn => intervalos.push(fn)
  });
  return { ids, guardado, cartas: ids.get('tarjetas').children, ahora: () => ahora, avanzar(ms) { ahora += ms; intervalos.forEach(fn => fn()); } };
}
test('Una visita y un enlace al día 12 no inician ni abren el regalo', async () => {
  const p = pagina({ busqueda: '?dia=12' });
  assert.equal(p.cartas.length, 12);
  assert.equal(p.guardado.has('fechaAperturaDia1'), false);
  assert.equal(p.cartas[11].attributes['aria-disabled'], 'true');
  await p.cartas[11].click();
  assert.equal(p.ids.get('cartaModal').open, false);
  assert.equal(p.guardado.has('fechaAperturaDia1'), false);
});
test('El primer sobre conserva la marca exacta y no permite avanzar por el modal', async () => {
  const p = pagina(); await p.cartas[0].click();
  assert.equal(Number(p.guardado.get('fechaAperturaDia1')), p.ahora());
  assert.equal(p.ids.get('cartaModal').open, true);
  assert.equal(p.ids.get('cartaSiguiente').disabled, true);
  const inicio = p.guardado.get('fechaAperturaDia1');
  p.ids.get('cartaModal').close(); p.avanzar(10000); await p.cartas[0].click();
  assert.equal(p.guardado.get('fechaAperturaDia1'), inicio);
});
test('Las cartas se liberan mientras la página sigue abierta y al recargar', async () => {
  const p = pagina(); await p.cartas[0].click(); p.ids.get('cartaModal').close();
  p.avanzar(C.medianoche('2026-12-14') - p.ahora());
  assert.equal(p.cartas[1].attributes['aria-disabled'], 'false');
  assert.equal(p.cartas[2].attributes['aria-disabled'], 'true');
  await p.cartas[1].click();
  const nueva = pagina({ guardado: p.guardado, ahoraInicial: p.ahora() });
  assert.equal(nueva.cartas[1].attributes['aria-disabled'], 'false');
  assert.equal(nueva.ids.get('abiertasContador').textContent, '02');
});
test('Abrir y reiniciar una prueba deja intactos el inicio y el progreso real', async () => {
  const guardado = new Map([['fechaAperturaDia1', '1797180000000'], ['adviento_abiertas_v1', '[1]']]);
  const p = pagina({ prueba: true, guardado });
  await p.cartas[11].click();
  assert.equal(p.ids.get('cartaModal').open, true);
  assert.equal(guardado.get('fechaAperturaDia1'), '1797180000000');
  assert.equal(guardado.get('adviento_abiertas_v1'), '[1]');
  assert.equal(guardado.get('adviento_prueba_abiertas_v1'), '[12]');
  await p.ids.get('reiniciarPrueba').click();
  assert.equal(guardado.has('adviento_prueba_abiertas_v1'), false);
  assert.equal(guardado.get('adviento_abiertas_v1'), '[1]');
});
test('Si el navegador no puede guardar, no abre una carta ni inicia el contador', async () => {
  const p = pagina({ bloqueado: true }); await p.cartas[0].click();
  assert.equal(p.ids.get('cartaModal').open, false);
  assert.equal(p.guardado.has('fechaAperturaDia1'), false);
  assert.ok(p.ids.get('aviso').textContent.includes('almacenamiento'));
});
