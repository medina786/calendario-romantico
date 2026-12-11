'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const Module = require('node:module');
const { obtenerPlan, crearCorreo, validarURL, validarEmail, main } = require('../scripts/enviar-correo.js');
const base = { CALENDARIO_INICIO: '2026-12-13', GITHUB_EVENT_NAME: 'schedule', PAGE_URL: 'https://medina786.github.io/calendario-romantico/', GMAIL_USER: 'yo@example.com', DESTINATARIO_EMAIL: 'ella@example.com', GMAIL_APP_PASSWORD: 'abcdefghijklmnop' };
const t = s => new Date(s).getTime();

test('Sólo hay envíos programados en los días 1 a 12 inclusive', () => {
  assert.equal(obtenerPlan(base, t('2026-12-12T09:00:00-06:00')).activo, false);
  for (let dia = 1; dia <= 12; dia++) {
    const plan = obtenerPlan(base, t(`2026-12-${12 + dia}T09:00:00-06:00`));
    assert.equal(plan.activo, true); assert.equal(plan.dia, dia);
  }
  assert.equal(obtenerPlan(base, t('2026-12-25T09:00:00-06:00')).activo, false);
});
test('Sin fecha inicial no se envía; una fecha inválida falla de forma visible', () => {
  assert.equal(obtenerPlan({}).activo, false);
  assert.throws(() => obtenerPlan({ CALENDARIO_INICIO: '2026-02-30' }));
});
test('Una prueba manual no necesita fecha y nunca puede activarse por cron', () => {
  assert.equal(obtenerPlan({ MODO_PRUEBA_CORREO: 'true', DIA_PRUEBA: '12', GITHUB_EVENT_NAME: 'workflow_dispatch' }).dia, 12);
  assert.throws(() => obtenerPlan({ MODO_PRUEBA_CORREO: 'true', DIA_PRUEBA: '0' }));
  assert.throws(() => obtenerPlan({ MODO_PRUEBA_CORREO: 'true', DIA_PRUEBA: '2.5' }));
  assert.throws(() => obtenerPlan({ MODO_PRUEBA_CORREO: 'true', GITHUB_EVENT_NAME: 'schedule' }));
});
test('El correo escapa nombres, incluye alternativa de texto y enlace al sobre', () => {
  const mensaje = crearCorreo({ dia: 3, prueba: true }, { ...base, NOMBRE_NOVIA: '<img src=x onerror=alert(1)>', NOMBRE_REMITENTE: 'Diego & Abi' });
  assert.ok(mensaje.subject.startsWith('[PRUEBA]'));
  assert.ok(mensaje.html.includes('&lt;img'));
  assert.ok(!mensaje.html.includes('<img src=x'));
  assert.ok(mensaje.html.includes('Diego &amp; Abi'));
  assert.ok(mensaje.text.includes('?dia=3#calendario'));
  assert.ok(mensaje.html.includes('role="presentation"'));
});
test('El día 1 invita a empezar sin afirmar que ya se abrió la primera carta', () => {
  const mensaje = crearCorreo({ dia: 1, prueba: false }, base);
  assert.ok(mensaje.text.includes('Abre el primer sobre para comenzar'));
});
test('No acepta URLs con secretos, HTTP, marcadores o listas de destinatarios', () => {
  for (const url of ['http://ejemplo.com', 'javascript:alert(1)', 'https://user:pass@ejemplo.com', 'https://TU_USUARIO.github.io/TU_REPO/']) assert.throws(() => validarURL(url));
  for (const email of ['a@b.com,b@c.com', 'a@b.com\r\nBcc: x@y.com', 'no-es-correo']) assert.throws(() => validarEmail(email, 'EMAIL'));
});
test('El envío de prueba usa al remitente, TLS y no imprime datos privados (SMTP simulado)', async () => {
  const original = Module._load;
  let opciones, enviado, cerrado = false;
  Module._load = function (id, ...args) {
    if (id === 'nodemailer') return { createTransport(config) { opciones = config; return { async sendMail(m) { enviado = m; return { accepted: [m.to], rejected: [] }; }, close() { cerrado = true; } }; } };
    return original.call(this, id, ...args);
  };
  try {
    await main([], { ...base, MODO_PRUEBA_CORREO: 'true', GITHUB_EVENT_NAME: 'workflow_dispatch' });
    assert.equal(enviado.to, base.GMAIL_USER);
    assert.equal(enviado.from.address, base.GMAIL_USER);
    assert.equal(opciones.host, 'smtp.gmail.com'); assert.equal(opciones.port, 465); assert.equal(opciones.secure, true);
    assert.equal(opciones.debug, false); assert.equal(opciones.tls.minVersion, 'TLSv1.2'); assert.equal(cerrado, true);
  } finally { Module._load = original; }
});
test('Fuera de la ventana no se carga SMTP ni se exigen Secrets', async () => {
  await main([], { CALENDARIO_INICIO: '2023-01-01', GITHUB_EVENT_NAME: 'schedule' });
});
