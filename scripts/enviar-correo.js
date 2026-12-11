/** Node.js 24+ · Gmail SMTP con contraseña de aplicación.
 * Nunca pongas credenciales aquí. Se leen únicamente de variables de entorno.
 * --check: evalúa la ventana de envío, no requiere Nodemailer ni contraseñas.
 * --preview: genera correo-preview.html, SIN conectar a Gmail ni enviar nada.
 */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const C = require('../assets/calendario.js');

function escapar(valor) {
  return String(valor).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function obtenerPlan(env = process.env, ahora = Date.now()) {
  const prueba = env.MODO_PRUEBA_CORREO === 'true';
  const manual = !env.GITHUB_EVENT_NAME || env.GITHUB_EVENT_NAME === 'workflow_dispatch';
  if (prueba && !manual) throw new Error('Los envíos de prueba sólo se permiten en ejecución manual.');
  if (prueba) {
    const dia = Number(env.DIA_PRUEBA || '1');
    if (!Number.isInteger(dia) || dia < 1 || dia > 12) throw new Error('DIA_PRUEBA debe ser un entero del 1 al 12.');
    return { activo: true, prueba: true, dia, fecha: C.fechaCDMX(ahora), motivo: 'Correo de prueba al remitente.' };
  }
  if (!env.CALENDARIO_INICIO) return { activo: false, prueba: false, motivo: 'Configura CALENDARIO_INICIO con la fecha CDMX en que ella abrió el día 1.' };
  const dia = C.diaCorreo(env.CALENDARIO_INICIO, ahora); // Rechaza fechas inexistentes.
  return { activo: dia >= 1 && dia <= 12, prueba: false, dia, fecha: C.fechaCDMX(ahora), motivo: dia < 1 ? 'El calendario aún no comienza.' : dia > 12 ? 'Los doce días ya terminaron.' : `Recordatorio del día ${dia}.` };
}
function validarURL(valor) {
  let url;
  try { url = new URL(valor); } catch { throw new Error('Configura PAGE_URL con la dirección HTTPS de GitHub Pages.'); }
  if (url.protocol !== 'https:' || url.username || url.password || /TU_USUARIO|TU_REPO/i.test(url.href)) throw new Error('PAGE_URL debe ser una URL HTTPS real, sin credenciales ni marcadores.');
  return url;
}
function validarEmail(valor, nombre) {
  // Se admite exactamente un buzón. Impide saltos de línea y listas de destinatarios.
  if (!/^[^\s<>@,;]+@[^\s<>@,;]+\.[^\s<>@,;]+$/.test(valor || '')) throw new Error(`Configura ${nombre} con una sola dirección de correo válida.`);
  return valor;
}
function crearCorreo(plan, env = process.env) {
  const url = validarURL(env.PAGE_URL);
  url.searchParams.set('dia', String(plan.dia));
  url.hash = 'calendario';
  const nombre = env.NOMBRE_NOVIA || 'Abigail';
  const autor = env.NOMBRE_REMITENTE || 'Diego';
  const n = escapar(nombre), a = escapar(autor), enlace = escapar(url.href);
  const asunto = plan.dia === 1 ? 'Tu primera carta te está esperando ♡' : `Día ${plan.dia}: un nuevo recuerdo para ti ♡`;
  const titulo = plan.dia === 1 ? 'Nuestra historia empieza contigo.' : plan.dia === 12 ? 'La última carta. Todo mi amor.' : 'Hoy también te elegiría a ti.';
  const texto = plan.dia === 1 ? 'Hay doce pequeñas cartas preparadas para ti. Abre el primer sobre para comenzar este regalo, un recuerdo a la vez.' : `Tu carta del día ${plan.dia} ya está disponible. Regálate un ratito para volver a uno de nuestros recuerdos y descubrir lo que quiero decirte hoy.`;
  return {
    subject: `${plan.prueba ? '[PRUEBA] ' : ''}${asunto}`,
    text: `${plan.prueba ? 'PRUEBA: este correo se envió al remitente, no a la destinataria.\n\n' : ''}Hola, ${nombre}.\n\n${titulo}\n\n${texto}\n\nAbre tu carta: ${url.href}\n\nUsa el navegador donde abriste el primer sobre para conservar tu progreso.\n\nCon todo mi amor,\n${autor}`,
    html: `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:24px 10px;background:#f4ece5;color:#503c3c;font-family:Arial,sans-serif;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${escapar(asunto)} Una pequeña pausa para nosotros.</div>
<table role="presentation" cellpadding="0" cellspacing="0" width="100%"><tr><td align="center">
<table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:560px;background:#fbf7f0;border:1px solid #e4d6c7;border-radius:12px;overflow:hidden;">
<tr><td align="center" style="padding:34px 22px 20px;border-top:5px solid #742d43;">
<p style="font-size:10px;letter-spacing:3px;color:#947046;margin:0 0 24px;">12 DÍAS DE NOSOTROS</p>
<div style="font-size:40px;color:#742d43;">♡</div>
<p style="font-size:11px;letter-spacing:2px;color:#947046;">CARTA ${String(plan.dia).padStart(2, '0')} DE 12</p>
<h1 style="font-family:Georgia,serif;font-weight:400;font-size:35px;line-height:1.15;color:#742d43;margin:20px 0;">${titulo}</h1>
</td></tr><tr><td style="padding:0 30px 26px;text-align:center;">
${plan.prueba ? '<p style="border:1px dashed #ab8753;padding:10px;font-size:12px;">Vista de prueba · enviado sólo al remitente.</p>' : ''}
<p style="font-family:Georgia,serif;font-size:22px;">Hola, ${n}.</p>
<p style="font-size:15px;line-height:1.9;color:#6d5854;">${texto}</p>
<table role="presentation" align="center" cellpadding="0" cellspacing="0" style="margin:26px auto;"><tr><td bgcolor="#742d43" style="border-radius:5px;text-align:center;"><a href="${enlace}" style="display:inline-block;padding:16px 25px;color:#ffffff;text-decoration:none;font-size:14px;">Abrir mi carta &nbsp; ♡</a></td></tr></table>
<p style="font-family:Georgia,serif;font-size:21px;font-style:italic;color:#742d43;">Con todo mi amor,<br>${a}</p>
</td></tr><tr><td style="padding:20px 25px;background:#f1e7df;text-align:center;font-size:11px;line-height:1.8;color:#7d6b65;">Un recuerdo cada día, una historia que sigue.<br>Abre el enlace en el navegador donde comenzaste tu calendario.<br><a href="${enlace}" style="color:#742d43;overflow-wrap:anywhere;">Si el botón no abre, toca este enlace.</a></td></tr>
</table></td></tr></table></body></html>`
  };
}
async function main(args = process.argv.slice(2), env = process.env) {
  if (args.includes('--preview')) {
    const plan = obtenerPlan({ ...env, GITHUB_EVENT_NAME: 'workflow_dispatch', MODO_PRUEBA_CORREO: 'true' });
    const correo = crearCorreo(plan, { ...env, PAGE_URL: env.PAGE_URL || 'https://medina786.github.io/calendario-romantico/' });
    const destino = path.resolve('correo-preview.html'); fs.writeFileSync(destino, correo.html, 'utf8');
    console.log(`Vista previa creada: ${destino}. No se envió ningún correo.`); return;
  }
  const plan = obtenerPlan(env);
  if (args.includes('--check')) {
    if (env.GITHUB_OUTPUT) fs.appendFileSync(env.GITHUB_OUTPUT, `activo=${plan.activo}\n`, 'utf8');
    console.log(plan.motivo); return;
  }
  if (!plan.activo) { console.log(`Sin envío: ${plan.motivo}`); return; }
  const usuario = validarEmail(env.GMAIL_USER, 'GMAIL_USER');
  const destinatario = plan.prueba ? usuario : validarEmail(env.DESTINATARIO_EMAIL, 'DESTINATARIO_EMAIL');
  const password = (env.GMAIL_APP_PASSWORD || '').replace(/\s/g, '');
  if (!/^[A-Za-z0-9]{16}$/.test(password)) throw new Error('GMAIL_APP_PASSWORD debe ser una contraseña de aplicación de Google de 16 caracteres.');
  const correo = crearCorreo(plan, env);
  // Carga diferida: las pruebas y la vista previa funcionan sin instalar paquetes.
  const nodemailer = require('nodemailer');
  const transporte = nodemailer.createTransport({
    host: 'smtp.gmail.com', port: 465, secure: true,
    auth: { user: usuario, pass: password },
    tls: { minVersion: 'TLSv1.2' },
    connectionTimeout: 30000, greetingTimeout: 30000, socketTimeout: 60000,
    disableFileAccess: true, disableUrlAccess: true,
    logger: false, debug: false
  });
  try {
    const resultado = await transporte.sendMail({
      from: { name: env.NOMBRE_REMITENTE || 'Diego', address: usuario },
      to: destinatario, ...correo
    });
    if (!resultado.accepted || resultado.accepted.length !== 1 || (resultado.rejected || []).length) throw new Error('SMTP no aceptó al destinatario.');
    console.log(`Gmail aceptó el correo ${plan.prueba ? 'de prueba' : 'del día ' + plan.dia}. Revisa también Spam/Promociones.`);
  } finally { transporte.close(); }
}
if (require.main === module) main().catch(error => {
  // Los errores SMTP pueden incluir direcciones. Evitamos imprimir respuesta,
  // stack, contraseña, configuración del transporte y datos del destinatario.
  if (error.code === 'EAUTH') console.error('Gmail rechazó la autenticación. Revisa la verificación en dos pasos y la contraseña de aplicación.');
  else if (error.code) console.error(`Falló el envío SMTP (${String(error.code).replace(/[^A-Z0-9_]/g, '')}). Revisa los Secrets y vuelve a probar.`);
  else if (error.message.includes('nodemailer')) console.error('Instala las dependencias con npm install antes de enviar.');
  else console.error(error.message);
  process.exitCode = 1;
});
module.exports = { obtenerPlan, crearCorreo, validarURL, validarEmail, escapar, main };
