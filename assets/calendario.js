/* Reglas compartidas por la página y el correo. Sin dependencias ni datos privados.
 * Política elegida: medianoche de Ciudad de México (UTC−06:00 desde 2023).
 * El timestamp de la primera apertura se conserva completo, en milisegundos.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.Calendario = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const TOTAL_DIAS = 12;
  const DIA_MS = 86400000;
  const ZONA_HORARIA = 'America/Mexico_City';
  const OFFSET_CDMX_MS = 6 * 3600000;
  const formatter = new Intl.DateTimeFormat('en-CA', { timeZone: ZONA_HORARIA, year: 'numeric', month: '2-digit', day: '2-digit' });
  function fechaCDMX(timestamp = Date.now()) {
    const p = Object.fromEntries(formatter.formatToParts(new Date(timestamp)).map(x => [x.type, x.value]));
    return `${p.year}-${p.month}-${p.day}`;
  }
  function medianoche(fecha) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha || '')) throw new Error('La fecha debe tener formato AAAA-MM-DD.');
    const [a, m, d] = fecha.split('-').map(Number);
    const civil = new Date(Date.UTC(a, m - 1, d));
    if (a < 2023 || civil.toISOString().slice(0, 10) !== fecha) throw new Error('Fecha inexistente o anterior a 2023.');
    return civil.getTime() + OFFSET_CDMX_MS;
  }
  function desbloqueo(inicio, dia) {
    if (!Number.isFinite(inicio) || !Number.isInteger(dia) || dia < 1 || dia > TOTAL_DIAS) throw new Error('Inicio o día inválido.');
    return dia === 1 ? inicio : medianoche(fechaCDMX(inicio)) + (dia - 1) * DIA_MS;
  }
  function disponibles(inicio, ahora = Date.now()) {
    if (inicio === null) return 1; // Únicamente el primer sobre antes de empezar.
    if (!Number.isFinite(inicio)) throw new Error('Marca de apertura inválida.');
    const diferencia = medianoche(fechaCDMX(ahora)) - medianoche(fechaCDMX(inicio));
    return Math.max(1, Math.min(TOTAL_DIAS, 1 + Math.floor(diferencia / DIA_MS)));
  }
  function diaCorreo(fechaInicio, ahora = Date.now()) {
    return 1 + Math.floor((medianoche(fechaCDMX(ahora)) - medianoche(fechaInicio)) / DIA_MS);
  }
  function cuentaRegresiva(ms) {
    let s = Math.max(0, Math.ceil(ms / 1000));
    const dias = Math.floor(s / 86400); s %= 86400;
    const h = String(Math.floor(s / 3600)).padStart(2, '0');
    const m = String(Math.floor((s % 3600) / 60)).padStart(2, '0');
    return `${dias ? dias + 'd ' : ''}${h}:${m}:${String(s % 60).padStart(2, '0')}`;
  }
  return Object.freeze({ TOTAL_DIAS, DIA_MS, ZONA_HORARIA, fechaCDMX, medianoche, desbloqueo, disponibles, diaCorreo, cuentaRegresiva });
});
