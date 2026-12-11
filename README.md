# 12 días de nosotros ♡

Un calendario romántico para Abigail, de Diego. Doce sobres, recuerdos en formato carta/Polaroid y recordatorios por Gmail, con frontend estático en GitHub Pages. Puedes cambiar todos los nombres y textos.

**El proyecto se entrega en modo de prueba. Cambia `const MODO_PRUEBA = true;` a `false` en `assets/app.js` antes de compartirlo.**

## 1. Estructura del repositorio

Sube **el contenido** de esta carpeta a la raíz del repositorio; no subas otra carpeta `calendario-romantico` dentro.

```text
index.html
assets/
  estilos.css
  app.js
  calendario.js
  corazon.svg
  rama.svg
  recuerdo.svg
fotos/
  .gitkeep
  dia1.jpg ... dia12.jpg      ← tus fotos; todavía no están incluidas
musica/
  .gitkeep
  nuestra-cancion.mp3        ← opcional; agrega tu archivo
scripts/
  enviar-correo.js
  servidor.js
tests/
  calendario.test.js
  correo.test.js
  pagina.test.js
.github/
  workflows/
    notificacion-diaria.yml
.gitignore
.nojekyll
package.json
README.md
```

`index.html` es la página; los estilos y JavaScript están separados para facilitar las ediciones. `assets/calendario.js` comparte las mismas reglas de fecha entre la página y los correos. No necesitas compilar el frontend. Los marcadores de fotos son locales y funcionan sin servicios de imágenes externos. Las fuentes de Google tienen alternativas locales si no hay conexión.

## 2. Personaliza fotos, cartas y música

1. Abre `assets/app.js`. Cambia `NOMBRE_NOVIA` y `TU_NOMBRE` si lo deseas.
2. Edita los doce objetos de `diasData`: `dia`, `titulo`, `fechaRecuerdo`, `imagen` y `mensaje`. Cada objeto está identificado con su día. Los textos entre `[corchetes]` indican dónde escribir tu historia; bórralos al terminar.
3. Copia tus fotos a `fotos/dia1.jpg` hasta `fotos/dia12.jpg`. Los nombres distinguen mayúsculas de minúsculas en Pages. Si tienes `.png` o `.webp`, cambia también `imagen` en el objeto correspondiente. Se recomienda tamaño inferior a 1 MB por foto. Si falta una imagen, aparece un marcador ilustrado, sin romper la carta.
4. Opcional: sube `musica/nuestra-cancion.mp3`. También puedes cambiar la ruta del `<audio>` en `index.html`. Usa música que tengas permiso de compartir. La música empieza únicamente si ella pulsa el botón.
5. El título está en `index.html`; la paleta y la presentación están en `assets/estilos.css`.

Las fechas y anécdotas de muestra no pretenden describir recuerdos reales: reemplázalas por las tuyas.

## 3. Prueba la página en tu computadora

Necesitas [Node.js 24 o posterior](https://nodejs.org/). En una terminal dentro de la carpeta:

```bash
npm start
```

Abre [http://localhost:4173](http://localhost:4173). Para la página y las pruebas no necesitas instalar dependencias.

- Con `MODO_PRUEBA = true` puedes abrir los doce días. Sólo se guarda `adviento_prueba_abiertas_v1`; **no se escribe `fechaAperturaDia1` ni el progreso real**.
- El botón “Reiniciar prueba” limpia exclusivamente ese progreso de prueba.
- Comprueba las cartas, el cierre con Esc, los botones anterior/siguiente, las fotos y la música.
- Para probar el bloqueo real, cambia a `false` y usa un perfil de navegador distinto del que ella utilizará. Antes del primer clic, sólo se puede abrir el día 1. Los intentos de abrir días futuros muestran candado, aviso y una vibración visual.
- Si el almacenamiento está bloqueado, la página avisa y no empieza un calendario que no pueda conservar.

Pruebas automáticas de reglas y del correo, **sin envío real**:

```bash
npm test
```

Vista previa HTML del correo, **sin credenciales y sin conectar a Gmail**:

```bash
npm run preview:correo
```

Abre el archivo `correo-preview.html` generado. No se sube a Git.

## 4. Crea el repositorio y activa GitHub Pages

Nombre propuesto: **calendario-romantico**. Cuenta: **medina786**. Cambia los enlaces si usas otro nombre.

1. Ve a [crear repositorio](https://github.com/new). Elige el nombre. Para Pages con GitHub Free, utiliza un repositorio público. Si tu plan admite Pages desde repositorios privados, puedes elegir esa opción, teniendo presente que la web puede seguir siendo pública.
2. En **Add file → Upload files**, arrastra el contenido completo del proyecto, incluidas las carpetas. Confirma que también se suban `.github/workflows/notificacion-diaria.yml`, `.gitignore` y `.nojekyll`; algunas herramientas ocultan nombres que empiezan con punto. No subas el ZIP sin extraer.
3. Haz commit en la rama principal, normalmente `main`.
4. En **Settings → Pages → Build and deployment → Source**, selecciona **Deploy from a branch**.
5. Selecciona **main** y **/(root)**, y pulsa **Save**.
6. Espera a que termine la publicación y comprueba el enlace que GitHub muestra en Pages. Para el nombre propuesto será [https://medina786.github.io/calendario-romantico/](https://medina786.github.io/calendario-romantico/).

Alternativa por Git (en una terminal en esta carpeta, después de crear un repositorio vacío):

```bash
git init -b main
git add .
git commit -m "Crear calendario romantico de doce dias"
git remote add origin https://github.com/medina786/calendario-romantico.git
git push -u origin main
```

La autenticación de Git la realiza tu administrador de credenciales. No pongas tokens en comandos ni en archivos del proyecto.

## 5. Configura Gmail y los tres Secrets

En tu cuenta de Google:

1. Activa la [verificación en dos pasos](https://myaccount.google.com/security).
2. Abre [Contraseñas de aplicaciones](https://myaccount.google.com/apppasswords).
3. Crea una contraseña para este calendario. Google entrega una clave de **16 caracteres**. Guarda esa clave; **no uses tu contraseña normal de Gmail**. Si copias los espacios de presentación, el script los elimina.
4. Si no aparece la opción, revisa las [restricciones de Google](https://support.google.com/accounts/answer/185833): algunas cuentas de escuela/trabajo o con Protección Avanzada no permiten usarla.

En el repositorio: **Settings → Secrets and variables → Actions → Secrets → New repository secret**.

| Secret | Valor |
| --- | --- |
| `GMAIL_USER` | Tu dirección completa de Gmail; será la cuenta que envía. |
| `GMAIL_APP_PASSWORD` | La contraseña de aplicación de 16 caracteres. |
| `DESTINATARIO_EMAIL` | El correo de tu novia; una sola dirección. |

No pegues estas credenciales en el frontend, el README, Issues ni commits. El script usa `smtp.gmail.com`, puerto **465**, con TLS. Los Secrets se proporcionan únicamente al paso que envía.

## 6. Variables del calendario y coordinación de los correos

En **Settings → Secrets and variables → Actions → Variables → New repository variable**:

| Variable | Obligatoria | Valor |
| --- | --- | --- |
| `PAGE_URL` | Sí para enviar | `https://medina786.github.io/calendario-romantico/` o la URL real que muestre Pages. |
| `CALENDARIO_INICIO` | Sí para correos reales | Fecha de CDMX en que ella **abre el día 1**, por ejemplo `2026-12-13`. No es una fecha predeterminada del proyecto. |
| `NOMBRE_NOVIA` | No | `Abigail` por defecto. |
| `NOMBRE_REMITENTE` | No | `Diego` por defecto. |

**Limitación técnica que debes tener presente:** GitHub Pages es estático y GitHub Actions no tiene acceso al `localStorage` de su teléfono. El primer clic no puede activar automáticamente el cron con sólo estas herramientas. Por eso se configura `CALENDARIO_INICIO` manualmente. Esa variable controla los correos, **no inicia ni adelanta la página**.

Cómo coordinarlos:

1. Deja `CALENDARIO_INICIO` sin crear mientras preparas el regalo; el cron no enviará nada.
2. Comparte la página y, cuando ella abra el día 1, pon esa fecha de Ciudad de México en `CALENDARIO_INICIO`.
3. Desde el día 2, a las 09:00 recibirá el recordatorio de la carta liberada a medianoche. Si configura el inicio después de las 09:00, no se recupera automáticamente el correo de ese día; puedes enviarlo manualmente.
4. Si quieres un correo de invitación del día 1 a las 09:00, fija previamente la fecha acordada. Si ella empieza otro día, ajusta la variable a su apertura real para que los recordatorios posteriores coincidan.

La fecha no se envía desde el navegador a ningún servicio. No hay tokens de GitHub dentro de la página.

## 7. Prueba el envío y activa la automatización

1. Abre **Actions → Una carta para ti · Notificación diaria**. Habilita los workflows si GitHub lo pide.
2. Pulsa **Run workflow** y deja **modo_prueba** activado. Elige un día del 1 al 12.
3. El correo llevará `[PRUEBA]` en el asunto y se enviará a **tu `GMAIL_USER`**, nunca al `DESTINATARIO_EMAIL`. Esta prueba no necesita `CALENDARIO_INICIO` y no altera el progreso de la página.
4. Revisa tu bandeja, Spam y Promociones. Un paso verde indica que Gmail aceptó el correo; no garantiza que haya llegado a la bandeja principal.
5. Para un envío real manual, desmarca **modo_prueba**. El día se calcula con `CALENDARIO_INICIO`; sólo se enviará si hoy cae entre los días 1 y 12. `dia_prueba` se ignora.

El cron es **`0 15 * * *`**: 15:00 UTC, equivalente a las **09:00 de Ciudad de México (UTC−06:00)**. La página y el script usan fechas de `America/Mexico_City`; no el huso horario del teléfono ni del runner.

El workflow comprueba la fecha todos los días, pero **sólo instala Nodemailer y envía dentro de la ventana de doce días**. Antes o después termina sin enviar; puedes deshabilitarlo al finalizar desde Actions. Las ejecuciones manuales de prueba funcionan en cualquier fecha.

GitHub puede retrasar o, en situaciones de carga, omitir ejecuciones programadas. El cron no garantiza entrega al minuto exacto ni recuperación automática de días perdidos. Debe existir en la rama predeterminada; en repositorios públicos GitHub puede suspender schedules tras 60 días sin actividad. Revisa Actions si preparas el regalo con mucha anticipación.

La concurrencia evita envíos simultáneos, pero no hay un registro externo de entrega: **volver a ejecutar un envío real puede mandar otro correo**. No reintentes un envío aceptado por Gmail sólo porque aún no lo ves en la bandeja.

## 8. Cómo funciona el bloqueo

- Una visita no inicia el calendario. El clic en el primer sobre real guarda `fechaAperturaDia1 = Date.now()` en milisegundos.
- Ese día sólo está disponible la primera carta. La segunda se libera a la siguiente **medianoche de CDMX**, la tercera a la siguiente, y así hasta doce.
- Esta es la modalidad de medianoche solicitada: si abre el día 1 a las 23:59, el día 2 se libera un minuto después. **No son intervalos de 24 horas completos.**
- Si empieza el 13 de diciembre, la carta 12 se abre el 24 de diciembre. Si empieza otra fecha, el calendario se adapta desde su primera apertura.
- Se pueden releer las cartas abiertas. Si se salta un día, las cartas ya liberadas permanecen disponibles.
- Antes de abrir el día 1, los sobres futuros muestran `--:--:--`, ya que aún no existe fecha inicial. Después muestran una cuenta regresiva real, actualizada cada segundo.
- Los enlaces `?dia=5#calendario` enfocan el sobre; no lo abren automáticamente y no saltan su bloqueo.
- Guarda el progreso en el mismo navegador y dispositivo. Borrar datos, usar incógnito o abrir otro navegador crea otro calendario independiente. Recomiéndale Chrome o Safari, en lugar del navegador interno de una aplicación.

Este bloqueo regula la experiencia de uso; no es cifrado ni control de acceso. En una web estática las cartas y fotos se pueden inspeccionar en el código o abrir por su URL. Cambiar el reloj o `localStorage` puede alterar el calendario. No publiques información que necesite privacidad real; para eso se requiere autenticación y un backend. Un repositorio privado por sí solo no hace privada una web de Pages.

## 9. Antes de enviárselo

- [ ] Reemplazaste las doce cartas y fechas de muestra.
- [ ] Subiste las doce fotos y, si quieres, la canción.
- [ ] Cambiaste `MODO_PRUEBA` a **false** y publicaste ese commit.
- [ ] Probaste el día 1 real, el candado del día 2 y el cierre del modal.
- [ ] Revisaste la versión de teléfono y computadora.
- [ ] Configuraste los tres Secrets y la URL real.
- [ ] Recibiste una prueba en tu propia cuenta.
- [ ] Ajustaste, o ajustarás al empezar, `CALENDARIO_INICIO` a la fecha real de apertura.

## Referencias oficiales

- [Configurar una fuente de publicación de GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
- [Eventos schedule y workflow_dispatch de GitHub Actions](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows).
- [Secrets para GitHub Actions](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets).
- [Nodemailer con Gmail](https://nodemailer.com/usage/using-gmail/).
- [Contraseñas de aplicación de Google](https://support.google.com/accounts/answer/185833).
