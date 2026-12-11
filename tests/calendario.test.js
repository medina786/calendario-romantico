'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const C = require('../assets/calendario.js');
const timestamp = texto => new Date(texto).getTime();

test('Antes del primer clic sólo está disponible el día 1', () => {
  assert.equal(C.disponibles(null, timestamp('2026-12-20T12:00:00-06:00')), 1);
});
test('El reloj empieza en la apertura exacta, y el día 2 espera a medianoche CDMX', () => {
  const inicio = timestamp('2026-12-13T22:36:24.567-06:00');
  assert.equal(C.desbloqueo(inicio, 1), inicio);
  assert.equal(C.disponibles(inicio, timestamp('2026-12-13T23:59:59.999-06:00')), 1);
  assert.equal(C.disponibles(inicio, timestamp('2026-12-14T00:00:00-06:00')), 2);
  assert.equal(C.desbloqueo(inicio, 2), timestamp('2026-12-14T00:00:00-06:00'));
});
test('El cambio de fecha UTC no adelanta las cartas de México', () => {
  const inicio = timestamp('2026-12-13T08:00:00-06:00');
  assert.equal(C.disponibles(inicio, timestamp('2026-12-14T02:00:00Z')), 1);
  assert.equal(C.fechaCDMX(timestamp('2026-12-14T02:00:00Z')), '2026-12-13');
});
test('Esperar varios días acumula cartas disponibles y nunca supera doce', () => {
  const inicio = timestamp('2026-12-13T10:00:00-06:00');
  assert.equal(C.disponibles(inicio, timestamp('2026-12-17T09:00:00-06:00')), 5);
  assert.equal(C.disponibles(inicio, timestamp('2026-12-24T00:00:00-06:00')), 12);
  assert.equal(C.disponibles(inicio, timestamp('2027-04-01T09:00:00-06:00')), 12);
});
test('Cruza meses, años y febrero bisiesto sin perder días', () => {
  assert.equal(C.diaCorreo('2026-12-31', timestamp('2027-01-01T09:00:00-06:00')), 2);
  assert.equal(C.diaCorreo('2028-02-28', timestamp('2028-03-01T09:00:00-06:00')), 3);
});
test('Fechas inexistentes y parámetros fuera del calendario se rechazan', () => {
  for (const fecha of ['2026-02-30', '2026-13-01', '13/12/2026', '2026-2-01', '2022-12-01']) assert.throws(() => C.medianoche(fecha));
  assert.throws(() => C.desbloqueo(Date.now(), 13));
  assert.throws(() => C.desbloqueo(NaN, 2));
});
test('La cuenta regresiva conserva días completos y redondea hacia arriba', () => {
  assert.equal(C.cuentaRegresiva(1), '00:00:01');
  assert.equal(C.cuentaRegresiva(90061000), '1d 01:01:01');
  assert.equal(C.cuentaRegresiva(-10), '00:00:00');
});
