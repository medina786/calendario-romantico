// ===== PERSONALIZA TU REGALO AQUÍ =====
const MODO_PRUEBA = false; // Cambia a false ANTES de compartir la página con ella.
const NOMBRE_NOVIA = 'Abigail';
const TU_NOMBRE = 'Diego';

// Sustituye cada texto entre comillas invertidas por tu carta. Puedes escribir
// varios párrafos, separados por una línea en blanco. No necesitas usar HTML.
// Sube fotos/dia1.jpg ... fotos/dia12.jpg. Si faltan, aparece el marcador local.
const diasData = [
  // DÍA 01 · El primer clic inicia el calendario real, nunca una simple visita.
  { dia: 1, titulo: 'Donde empezó todo', fechaRecuerdo: 'Nuestro primer capítulo', imagen: 'fotos/dia1.jpg', mensaje: `Abigail, hay historias que empiezan sin avisar y terminan cambiándolo todo. La nuestra es mi favorita.

Quería regalarte algo que pudieras abrir despacito: un recuerdo de amor, una sonrisa y una razón más para saber cuánto TE AMO.

una de nuestras primeras fotos,antes de saber que eres el amor de mi vida.` },
  // DÍA 02 · Reemplaza la fecha por la fecha real de tu fotografía.
  { dia: 2, titulo: 'Tu risa, mi lugar', fechaRecuerdo: 'Un día contigo', imagen: 'fotos/dia2.jpg', mensaje: `Hay una forma muy tuya de hacer que un día normal se vuelva inolvidable: reírte. Y yo podría quedarme ahí, escuchándote, toda mi vida.

Si no estoy mal una de nustras primeras navidades juntos my love.` },
  // DÍA 03
  { dia: 3, titulo: 'Nuestras Navidades', fechaRecuerdo: 'Un recuerdo para volver', imagen: 'fotos/dia3.jpg', mensaje: `Contigo aprendí que una aventura no necesita estar lejos. A veces basta caminar juntos, perdernos un poquito y encontrar una historia para contar después.

Siempre noa la pasabamos en el centro y quien diria que años despues, seria ahi donde recuperaria tu amor.` },
  // DÍA 04
  { dia: 4, titulo: 'Esa noche', fechaRecuerdo: 'La belleza de lo cotidiano', imagen: 'fotos/dia4.jpg', mensaje: `También te quiero en los días que no salen en las fotos: en las pláticas sin prisa, en los mensajes de buenas noches, en las ganas de saber cómo estuvo tu día.

recordando nuestro primer dia de reyes despus de volver a estar juntos. ` },
  // DÍA 05
  { dia: 5, titulo: 'Mi lugar favorito', fechaRecuerdo: 'Donde estamos juntos', imagen: 'fotos/dia5.jpg', mensaje: `Tengo lugares que me gustan mucho, pero ninguno se siente igual si tú no estás. Mi lugar favorito tiene menos que ver con una dirección y más con tus abrazos.

si no estoy mal, uno de nustros aniversarios, un recordatorio de lo mucho que te amo.` },
  // DÍA 06
  { dia: 6, titulo: 'Todo lo que admiro de ti', fechaRecuerdo: 'Siempre orgulloso de ti', imagen: 'fotos/dia6.jpg', mensaje: `Me enamora lo que eres, pero también todo lo que construyes: tu manera de seguir adelante, de cuidar a quienes quieres y de poner el corazón en lo que haces.

desde secundaria sabia todo lo que podrias lograr mi amor de aqui para adelante y seguir mejorando juntos.` },
  // DÍA 07
  { dia: 7, titulo: 'Nuestra canción', fechaRecuerdo: 'Una melodía de nosotros', imagen: 'fotos/dia7.jpg', mensaje: `Hay canciones que ya no puedo escuchar sin pensar en ti. Como si algunos momentos se hubieran quedado viviendo entre sus notas.

no tengo una foto de ese dia, pero recuerdo que bailamos por primera vez solo tu y yo` },
  // DÍA 08
  { dia: 8, titulo: 'De tu mano', fechaRecuerdo: 'En cada versión de nosotros', imagen: 'fotos/dia8.jpg', mensaje: `Gracias por estar también cuando las cosas se complican. Por recordarme que acompañarnos es una de las formas más bonitas de querernos.

Gracias por soportarme cuando soy odioso, se que no soy una persona facil gracias por seguir conmigo pese a nuestras altas y bajas.` },
  // DÍA 09
  { dia: 9, titulo: 'Lo que sólo tú y yo sabemos', fechaRecuerdo: 'Nuestro pequeño universo', imagen: 'fotos/dia9.jpg', mensaje: `Solo tu y yo sabemos por que volvimos y lo mucho que nos amamos, las palabras que sólo entendemos nosotros y los recuerdos que aparecen con una mirada.

jajajajajaj este dia te traje de ultimo minuto, recien regresabamos y yo te traje a la posada despues d eir por una piñata, te amo muchisimo.` },
  // DÍA 10
  { dia: 10, titulo: 'Volvería a elegirte', fechaRecuerdo: 'Una elección de todos los días', imagen: 'fotos/dia10.jpg', mensaje: `Si pudiera volver al inicio con todo lo que hoy sé, volvería a acercarme a ti. Volvería a elegir esta historia, con sus aprendizajes, sus abrazos y todas sus ganas de seguir.

por que preferiero un mal dia contigo, que un buen dia con otra persona, siempre tu, sobre todo y sobre tod@s` },
  // DÍA 11
  { dia: 11, titulo: 'Todo lo que nos falta', fechaRecuerdo: 'Los recuerdos que vienen', imagen: 'fotos/dia11.jpg', mensaje: `Todavía hay lugares que quiero conocer contigo, fotos que no hemos tomado y días sencillos que me ilusiona compartir. Pensar en todo eso me hace sonreír.

nos falta una vida juntos, pero poco a poco vamos comenzando a tener una increible historia, por que este año sea lleno de nuevas aventuras y viajes juntos.` },
  // DÍA 12 · La carta final. Puedes hacerla especialmente larga.
  { dia: 12, titulo: 'Mi regalo eres tú', fechaRecuerdo: 'Hoy y lo que venga', imagen: 'fotos/dia12.jpg', mensaje: `Llegamos a la última carta, pero no al final de nuestra historia.

Gracias por ser parte de mi vida, Abigail. Por todo lo que hemos sido y por todo lo que todavía podemos ser. Si estos doce días te hicieron sonreír, ya cumplieron su propósito.

Año increible, los dos viajamos por primera vez te graduaste, tenemos trabajo de nuestras carreras, viaje por primera vezen avion y  nuevamente eres otra primera vez para mi, ya van como 50 jajajaja, es realmente complicado tratar de resumir nuestra historia en 12 fotos 
espero haberte hecho sonreir estos dias.
te amo corazon, salud por nosotros, deseo una vida llena de exito contigo.

Te amo. ayer, hoy y siempre .` }
];

// ===== FUNCIONAMIENTO · No necesitas editar a partir de aquí =====
(() => {
  'use strict';
  const C = Calendario;
  const $ = id => document.getElementById(id);
  // La clave solicitada se usa literalmente en producción.
  // Las pruebas no leen ni escriben el inicio ni las cartas del regalo real.
  const CLAVE_INICIO = 'fechaAperturaDia1';
  const CLAVE_ABIERTAS = MODO_PRUEBA ? 'adviento_prueba_abiertas_v1' : 'adviento_abiertas_v1';
  const reduceMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let inicio = null, abiertas = new Set(), guardadoDisponible = true, ocupada = false;
  let diaActual = 1, botonOrigen = null, avisoTimer, primeraSincronizacion = true;
  const tarjetas = [];
  const candado = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V6a4 4 0 0 1 8 0v4M12 14v3"/></svg>';

  function avisar(texto) {
    $('aviso').textContent = texto;
    $('aviso').classList.add('visible');
    clearTimeout(avisoTimer);
    avisoTimer = setTimeout(() => $('aviso').classList.remove('visible'), 5200);
  }
  function leerEstado() {
    try {
      if (!MODO_PRUEBA) {
        const raw = localStorage.getItem(CLAVE_INICIO);
        const n = raw === null ? null : Number(raw);
        if (raw !== null && (!Number.isSafeInteger(n) || n < C.medianoche('2023-01-01') || n > Date.now())) {
          guardadoDisponible = false;
          avisar('La fecha guardada no es válida. Comprueba la fecha del teléfono antes de continuar.');
          return;
        }
        inicio = n;
      }
      let lista;
      try { lista = JSON.parse(localStorage.getItem(CLAVE_ABIERTAS) || '[]'); } catch { lista = []; }
      const limite = MODO_PRUEBA ? 12 : inicio === null ? 0 : C.disponibles(inicio);
      abiertas = new Set((Array.isArray(lista) ? lista : []).filter(n => Number.isInteger(n) && n >= 1 && n <= limite));
      const testKey = 'adviento_comprobar_guardado';
      localStorage.setItem(testKey, 'ok'); localStorage.removeItem(testKey);
    } catch {
      guardadoDisponible = false;
      avisar('Tu navegador no permite guardar el progreso. Abre este enlace en Chrome o Safari con el almacenamiento habilitado.');
    }
  }
  function limiteActual() { return MODO_PRUEBA ? 12 : C.disponibles(inicio); }
  function actualizar() {
    const ahora = Date.now(), limite = limiteActual();
    tarjetas.forEach(({ boton, estado, cuenta, sello, titulo }, i) => {
      const dia = i + 1, disponible = dia <= limite, vista = abiertas.has(dia);
      boton.className = `dia ${disponible ? (vista ? 'dia-abierto' : 'dia-disponible') : 'dia-bloqueado'}`;
      boton.setAttribute('aria-disabled', String(!disponible || !guardadoDisponible));
      estado.textContent = disponible ? (vista ? 'Una vez más' : 'Una carta para ti') : 'Un poquito de paciencia';
      titulo.textContent = disponible ? diasData[i].titulo : '';
      // No se incluyen títulos, fotos ni mensajes futuros en los nodos de las tarjetas bloqueadas.
      const valor = disponible ? '' : inicio === null ? '--:--:--' : C.cuentaRegresiva(C.desbloqueo(inicio, dia) - ahora);
      cuenta.textContent = valor;
      cuenta.hidden = disponible;
      const selloEstado = disponible ? (vista ? '✓' : '♡') : candado;
      if (sello.innerHTML !== selloEstado) sello.innerHTML = selloEstado;
      boton.setAttribute('aria-label', disponible ? `Día ${dia}. ${diasData[i].titulo}. ${vista ? 'Volver a leer' : 'Abrir carta'}` : `Día ${dia}. Bloqueado. ${inicio === null ? 'Abre primero el día 1.' : 'Se abre en ' + valor}`);
    });
    $('abiertasContador').textContent = String(abiertas.size).padStart(2, '0');
    $('avance').setAttribute('aria-valuenow', abiertas.size);
    $('avanceRelleno').style.width = `${abiertas.size / 12 * 100}%`;
    let instruccion;
    if (!guardadoDisponible) instruccion = 'Para empezar, permite guardar el progreso y comprueba la fecha del teléfono.';
    else if (MODO_PRUEBA) instruccion = 'Vista previa de tu regalo. Los doce sobres están disponibles para probar.';
    else if (abiertas.size === 12) instruccion = 'Doce cartas abiertas. Nuestra historia sigue escribiéndose contigo.';
    else if (inicio === null) instruccion = 'Abre el primer sobre. Nuestra cuenta de días empieza contigo.';
    else if (limite < 12) instruccion = `Tu próxima carta llega en ${C.cuentaRegresiva(C.desbloqueo(inicio, limite + 1) - ahora)} · medianoche de CDMX.`;
    else instruccion = 'Todas tus cartas están aquí. Vuelve a tus favoritas cuando quieras.';
    $('instruccion').textContent = instruccion;
    // Los enlaces de correo enfocan el sobre; nunca lo abren automáticamente.
    if (primeraSincronizacion) {
      primeraSincronizacion = false;
      const enlaceDia = Number(new URLSearchParams(location.search).get('dia'));
      if (Number.isInteger(enlaceDia) && enlaceDia >= 1 && enlaceDia <= 12) {
        tarjetas[enlaceDia - 1].boton.focus({ preventScroll: true });
        tarjetas[enlaceDia - 1].boton.scrollIntoView({ block: 'center', behavior: 'auto' });
      }
    }
    if ($('cartaModal').open) $('cartaSiguiente').disabled = diaActual >= limite;
  }
  function crearTarjetas() {
    diasData.forEach(dato => {
      const boton = document.createElement('button');
      boton.type = 'button'; boton.id = `dia-${dato.dia}`;
      boton.innerHTML = `<span class="dia-cabecera"><span class="dia-etiqueta">Día</span><span class="dia-numero">${String(dato.dia).padStart(2, '0')}</span></span><span class="sobre" aria-hidden="true"><span class="dia-sello"></span></span><span><span class="dia-estado"></span><span class="dia-titulo"></span><span class="dia-cuenta" aria-hidden="true"></span></span>`;
      tarjetas.push({ boton, estado: boton.querySelector('.dia-estado'), cuenta: boton.querySelector('.dia-cuenta'), sello: boton.querySelector('.dia-sello'), titulo: boton.querySelector('.dia-titulo') });
      boton.addEventListener('click', () => abrirDia(dato.dia, boton));
      $('tarjetas').append(boton);
    });
  }
  function vibrar(boton) {
    boton.classList.remove('vibrar');
    void boton.offsetWidth;
    boton.classList.add('vibrar');
    boton.addEventListener('animationend', () => boton.classList.remove('vibrar'), { once: true });
    if (navigator.vibrate && !reduceMovimiento) navigator.vibrate(25);
  }
  function celebrar() {
    if (reduceMovimiento) return;
    for (let i = 0; i < 30; i++) {
      const pieza = document.createElement('span'); pieza.className = 'confeti-pieza';
      pieza.textContent = i % 3 ? '✦' : '♥';
      pieza.style.setProperty('--dx', `${(Math.random() - .5) * Math.min(innerWidth, 850)}px`);
      pieza.style.setProperty('--dy', `${(Math.random() - .7) * 550}px`);
      pieza.style.setProperty('--giro', `${Math.random() * 360}deg`);
      if (i % 3 === 0) pieza.style.color = '#c99399';
      $('confeti').append(pieza);
      setTimeout(() => pieza.remove(), 1400);
    }
  }
  async function abrirDia(dia, origen = null) {
    if (ocupada) return;
    leerEstado(); // Relee por si hay otra pestaña abierta.
    if (!guardadoDisponible) { avisar('Activa el almacenamiento de este navegador para conservar tu primera carta.'); return; }
    if (dia > limiteActual()) {
      if (origen) vibrar(origen);
      avisar(inicio === null ? 'Todo empieza con la primera carta. Abre el día 01. ♡' : `Este recuerdo se abre en ${C.cuentaRegresiva(C.desbloqueo(inicio, dia) - Date.now())}. Lo bonito también sabe esperar. ♡`);
      return;
    }
    ocupada = true;
    try {
      if (!MODO_PRUEBA && inicio === null && dia === 1) {
        // Una sola escritura inicial. Recargar o volver a abrir no reinicia el reloj.
        inicio = Date.now();
        localStorage.setItem(CLAVE_INICIO, String(inicio));
      }
      abiertas.add(dia);
      localStorage.setItem(CLAVE_ABIERTAS, JSON.stringify([...abiertas].sort((a, b) => a - b)));
      if (origen) botonOrigen = origen;
      if ($('cartaModal').open) $('cartaModal').close();
      actualizar();
      $('apertura').hidden = false;
      if (!reduceMovimiento) await new Promise(resolve => setTimeout(resolve, 850));
      $('apertura').hidden = true;
      // Revalidación antes de insertar contenido: ni el enlace ?dia=12 evita el bloqueo.
      if (dia > limiteActual()) return;
      mostrarCarta(dia);
      celebrar();
    } catch {
      guardadoDisponible = false;
      avisar('No pudimos guardar tu carta. Revisa el espacio y los permisos de tu navegador y vuelve a abrir la página.');
    } finally { ocupada = false; $('apertura').hidden = true; }
  }
  function mostrarCarta(dia) {
    const dato = diasData[dia - 1]; diaActual = dia;
    $('cartaDia').textContent = `RECUERDO ${String(dia).padStart(2, '0')} DE 12`;
    $('cartaTitulo').textContent = dato.titulo;
    $('cartaFecha').textContent = dato.fechaRecuerdo;
    $('cartaImagen').alt = `Fotografía del recuerdo: ${dato.titulo}`;
    $('cartaImagen').onerror = () => {
      $('cartaImagen').onerror = null;
      $('cartaImagen').src = 'assets/recuerdo.svg';
      $('cartaImagen').alt = 'Un espacio reservado para nuestra fotografía';
    };
    $('cartaImagen').src = dato.imagen;
    $('cartaMensaje').replaceChildren(...dato.mensaje.split(/\n\s*\n/).map(texto => {
      const p = document.createElement('p'); p.textContent = texto; return p;
    }));
    $('cartaIndice').textContent = `${String(dia).padStart(2, '0')} / 12`;
    $('cartaAnterior').disabled = dia === 1;
    $('cartaSiguiente').disabled = dia >= limiteActual();
    $('cartaModal').showModal();
    $('cartaModal').scrollTop = 0;
    document.body.style.overflow = 'hidden';
  }
  document.querySelectorAll('[data-novia]').forEach(el => { el.textContent = NOMBRE_NOVIA; });
  document.querySelectorAll('[data-autor]').forEach(el => { el.textContent = TU_NOMBRE; });
  document.title = `12 días de nosotros · Para ${NOMBRE_NOVIA}`;
  $('modoPrueba').hidden = !MODO_PRUEBA;
  $('reiniciarPrueba').addEventListener('click', () => {
    try { localStorage.removeItem(CLAVE_ABIERTAS); abiertas.clear(); actualizar(); avisar('Prueba reiniciada. El regalo real sigue intacto.'); }
    catch { avisar('Tu navegador no permite borrar el progreso de prueba.'); }
  });
  $('cerrarModal').addEventListener('click', () => $('cartaModal').close());
  $('cartaModal').addEventListener('close', () => { document.body.style.overflow = ''; if (botonOrigen) botonOrigen.focus({ preventScroll: true }); });
  $('cartaModal').addEventListener('click', e => { if (e.target === $('cartaModal')) { const r = $('cartaModal').getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) $('cartaModal').close(); } });
  $('cartaAnterior').addEventListener('click', () => { if (diaActual > 1) abrirDia(diaActual - 1); });
  $('cartaSiguiente').addEventListener('click', () => { if (diaActual < limiteActual()) abrirDia(diaActual + 1); });
  const audio = $('musicaFondo'); audio.volume = .25;
  function actualizarMusica() { $('musicaBoton').setAttribute('aria-pressed', String(!audio.paused)); $('musicaTexto').textContent = audio.paused ? 'Un poco de música' : 'Pausar nuestra canción'; }
  $('musicaBoton').addEventListener('click', async () => {
    if (!audio.paused) { audio.pause(); return; }
    try { await audio.play(); } catch { avisar('Nuestra canción aún no está aquí. Mientras tanto, estas cartas también se leen bonito en silencio. ♡'); }
    actualizarMusica();
  });
  audio.addEventListener('play', actualizarMusica); audio.addEventListener('pause', actualizarMusica);
  if (!reduceMovimiento) for (let i = 0; i < 14; i++) {
    const p = document.createElement('span'); p.className = 'particula'; p.textContent = i % 3 ? '✧' : '♡';
    p.style.left = `${(i * 7.7) % 100}%`; p.style.animationDelay = `${-i * 2.8}s`; p.style.animationDuration = `${18 + i % 6}s`; $('ambiente').append(p);
  }
  leerEstado(); crearTarjetas(); actualizar();
  setInterval(actualizar, 1000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { leerEstado(); actualizar(); } });
  window.addEventListener('storage', e => { if ([CLAVE_INICIO, CLAVE_ABIERTAS].includes(e.key)) { leerEstado(); actualizar(); if ($('cartaModal').open && diaActual > limiteActual()) $('cartaModal').close(); } });
})();
