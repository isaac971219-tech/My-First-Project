# mi-primer-proyecto

Landing page de **Isaac Vergara Mejia** (Fitness Coach & Wellness Expert, Hamburgo, Alemania).

## Estructura

- `index.html` — página única (HTML + CSS + JS inline, sin build ni dependencias). Secciones: hero, about, services, results, clients, plans (planes por objetivo + reservar llamada de 30 min), CTA final.
- `Isaac GYM.jpeg`, `Isaacweb.jpeg` — fotos de perfil (no referenciadas actualmente en `index.html`).
- `Back David laid.jpg` — foto de fondo full-bleed de la sección "About".
- `gym photo.jpg`, `brutalismus gym 1.jpg`, `brutalismus gym 2.jpg` — posters/fallback de los video-cards (hero, about, results respectivamente).
- `Isaac biceps.mp4`, `Video Lads.mp4`, `Video Pull ups.mp4` — clips personales de Isaac entrenando, usados como fondo en loop.
- `video thunder.mp4` — **no usado** en la página (excluido explícitamente a pedido del usuario).
- `Man in black.jpg` — no referenciado actualmente (quedó sin uso tras el rediseño a video).

## Diseño

Estilo editorial cinematográfico en blanco y negro atenuado: marco exterior gris oscuro suave (`#262626`) con un "lienzo" interior (`#1e1e1e`) tipo pantalla-dentro-de-pantalla. Tipografía `Inter` (Google Fonts) en todo el sitio. Botones siempre en píldora (blanco sólido o solo-borde). Sin iconos ni badges de colores — el peso visual lo llevan la tipografía y la fotografía/video.

**Color de fondos (fotos y videos):** NO usar `grayscale(100%)`. El filtro estándar del sitio es `saturate(0.6) contrast(1.05) brightness(0.85)` — deja pasar algo de color real pero atenuado, manteniendo la atmósfera oscura. Aplicarlo consistentemente a cualquier foto/video de fondo nuevo.

### Video de fondo (hero / about / results)

Tres secciones tienen su propio video en loop personal de Isaac, repartido así:
- **Hero** → `Video Pull ups.mp4` (espalda/pull-ups) — el video destacado, ver abajo
- **About** → `Isaac biceps.mp4`
- **Results** → `Video Lads.mp4`

Resolución nativa (verificada leyendo el box `tkhd` de cada MP4 — `Video Pull ups.mp4` es, de los tres, el de **menor** resolución):
- `Video Pull ups.mp4`: 464×832
- `Isaac biceps.mp4` / `Video Lads.mp4`: 576×1024

Cada uno vive dentro de un componente reutilizable `.video-card`: contenedor acotado (`max-width: 560px`, `aspect-ratio: 4/5`, `border-radius: 12px`) — **nunca full-bleed a pantalla completa**, para evitar que un clip de baja resolución se vea pixelado al estirarse. El `<video>` interior overscanea un poco su marco (`top:-8%; height:116%`) para dar espacio al parallax sin dejar huecos.

El video del Hero (`Video Pull ups.mp4`) lleva además la clase `.video-card--featured`, que sube `max-width` a `720px` para darle más protagonismo que a los otros dos — un aumento moderado (no mayor) precisamente porque es el clip de menor resolución nativa; subirlo más allá empezaría a notarse borroso.

**Parallax:** implementado en JS puro (`translate3d` actualizado con `requestAnimationFrame` en scroll) y aplicado **únicamente a los `.video-card`** (el selector del script es `document.querySelectorAll('.video-card')`) — deliberadamente NO se usa `background-attachment: fixed` (poco confiable en Safari/iOS). Respeta `prefers-reduced-motion`: si está activo, se desactiva el parallax y el autoplay, dejando solo el poster estático. La capa de fondo general (ver abajo) queda fuera de este selector a propósito, así que no tiene ningún parallax.

**Rendimiento:** cada video usa `IntersectionObserver` para reproducirse solo cuando su sección está en el viewport y pausarse al salir — evita tener 3 videos decodificando simultáneamente sin necesidad. Atributos `autoplay muted loop playsinline` en el HTML como base.

**Nota de verificación:** el entorno de automatización de navegador usado durante el desarrollo (Claude in Chrome) no logra decodificar video en absoluto — se confirmó probando incluso un video de referencia externo conocido (MDN), aislado del código del proyecto, que falló igual. Los 3 archivos de video se verificaron como MP4 válidos (H.264, moov atom al inicio, fast-start) vía inspección de bytes; el comportamiento real de autoplay/parallax debe confirmarse en un navegador normal (o en el sitio ya publicado en GitHub Pages).

### Capa de fondo general (textura de página, sin cortes)

Las mismas 3 fotos "gym" forman además una **única capa de fondo continua** (`.page-texture`, con tres `.page-texture-layer` dentro: `.pt-1`/`.pt-2`/`.pt-3`) que cubre todo el alto de `.canvas` desde el principio — detrás de absolutamente todo, incluidos los video-cards (`z-index: 0` contra el `z-index: 2` de nav/secciones/footer). Es intencionalmente **estática**: al no llevar la clase `.video-card`, el script de parallax nunca la toca.

Cada capa cubre ~44% del alto total, con un solapamiento generoso (~16%) entre capas consecutivas, y cada una tiene su propio `mask-image: linear-gradient(...)` que la desvanece a transparente en sus bordes — así una foto se disuelve suavemente en la siguiente en vez de cortar en seco. Un único overlay compartido (`.page-texture::after`, `rgba(30,30,30,0.78)`) va por encima de las tres para que la opacidad (~22% de imagen visible) se vea uniforme y no se oscurezca de más en las zonas de solape:

- **`.pt-1`** (arriba, 0%–44%) → `brutalismus gym 2.jpg`
- **`.pt-2`** (medio, 28%–72%) → `gym photo.jpg`
- **`.pt-3`** (abajo, 56%–100%) → `brutalismus gym 1.jpg`

Mismo filtro `saturate(0.6) contrast(1.05) brightness(0.85)` que el resto del sitio.

## Planes y reservas (sin precios)

Desde dic 2026 la página **no muestra precios ni cobra con Stripe** (decisión del usuario). La sección `#plans` ("Choose your goal") tiene 6 planes por objetivo, cada uno con botón "Book a 30-min call":

- **Fat Loss** (bajar de peso, marcado "Most chosen") · **Mass** (subir de peso y ganar músculo) · **Get Strong** (fuerza) · **Shred** (estar rayado / definición) · **Functional** (movilidad y funcionalidad) · **Fit Nutrition** (mejorar la dieta y hábitos).

Los botones de las tarjetas de `#plans` ("See the plan & book", clave i18n `plan.view`) **no** reservan directamente: llevan a la página de su plan en `planes/` (ver abajo).

Los demás botones de reserva (nav, hero, CTA final, y los de las páginas de planes) llevan el atributo `data-meet="<plan>"`. Un script al inicio del `<script>` les pone el `href`:
- Si `MEETING_URL` (constante en el JS) tiene un link de Calendly / Google Calendar / Cal.com, todos abren ese link.
- Si está vacío, abren un email a `MEETING_EMAIL` con asunto "30-min call - <plan>".
- Estado actual: `MEETING_URL = 'https://calendly.com/isaac971219/30min'` (Calendly, 30 min, Google Meet).

**Regla:** no volver a añadir precios ni botones de pago sin preguntar primero al usuario.

## Páginas de planes (`planes/`)

Una página por plan: `fat-loss.html`, `mass.html`, `get-strong.html`, `shred.html`, `functional.html`, `fit-nutrition.html`. Mismo estilo que la landing (Anton + Inter, acento `#B08D57`, fondos oscuros, `.video-card`), con estilos compartidos en `planes/plan.css` y JS compartido en `planes/plan.js` (traducciones ES/DE de todas las páginas en un único `I18N`, misma clave `localStorage` `isaac-lang` que la landing; reservas `data-meet`; videos con IntersectionObserver y parallax).

Cada página: hero con video/foto propio → "What's included" → muestra de la semana 1 → bloque **bloqueado** (semanas 2–12, nutrición, biblioteca de videos, difuminado con "Full access for members") → Calendly integrado inline + botón de respaldo → fila "Other plans". Sin precios. Los textos de ejercicios son un borrador pendiente de revisar por Isaac.

**Paleta por plan** (metálicos apagados sobre casi negro, definidos en `plan.css` con `body[data-plan="…"]` → `--accent`, `--accent-light`, `--accent-dark`, `--bg`…): Fat Loss cobre `#B4704A` · Mass granate `#A0524F` · Get Strong acero `#7F93A6` · Shred titanio `#A9ADB3` · Functional pátina `#6E9A8C` · Fit Nutrition latón `#A79B5E`. Botones y título del hero con degradado metálico. En la landing, cada tarjeta de `#plans` lleva la clase `pc-<plan>` y al pasar el cursor toma el color de su plan. Calendly usa el mismo color (`primary_color`).

**Medios por plan:** cada tarjeta del hero lleva un clip propio de Isaac en `videos/plan-<plan>.mp4` (H.264 720×1280, ~10 s, fast-start, recortado con `avconvert`) con su póster `videos/plan-<plan>.jpg`: Fat Loss → corriendo de noche en pista · Get Strong → sentadilla con barra · Mass → press inclinado con mancuernas · Shred → espalda sin camisa posando en el vestidor · Functional → sentadilla búlgara (tijeras) con mancuernas · Fit Nutrition → foto de Unsplash (no hay video de comida). Los originales en bruto (23 videos de iCloud, ~950 MB) están en `videos-originales/` y **no se suben a git** (`.gitignore`). Los fondos del hero, de "Plan preview" y de la reserva son fotos de Pexels por plan, acreditadas en `planes/CREDITOS.md`. **No usar imágenes de Pinterest** (no tienen licencia de uso).

## Área de miembros (`planes/miembros/`)

Una página por plan (`planes/miembros/<plan>.html`, `noindex`) con el programa de 12 semanas: selector de semanas por fases, días con ejercicios (series × reps, descanso, nota de intensidad), hábitos semanales, casilla "hecho" guardada en `localStorage`, y guía de cada ejercicio en un modal (foto de inicio/final, pasos, claves, errores comunes). EN/ES/DE.

- Render: `miembros.js` + `miembros.css` (sobre `../plan.css` y `../plan.js`). Datos: `data/<plan>.js` → `window.PLAN_DATA` (escritos por los agentes entrenador/nutricionista y corregidos tras el revisor).
- Fotos de ejercicios: **free-exercise-db** (dominio público), enlazadas vía jsDelivr por id (`img`); `img:null` = tarjeta sin foto (carrera, caminata, movilidad).
- Español neutro (teléfono, banana, mantequilla de maní, sin "coger"); se habla de "Isaac", no "your coach".
- Publicada desde dic 2026 (aprobado por Isaac), pero **sin enlace público**: solo se llega con la URL o por el botón de admin. No es una protección real (web estática, repo público); para clientes de pago hará falta un sistema de membresía. Videos de técnica: se añadirán con Isaac más adelante.
- **Modo admin** (`planes/admin.js`, cargado en todas las páginas): se activa con `#admin=<clave>` (hash, no llega al servidor) (en el código solo está su SHA-256; la clave la tiene Isaac) y se desactiva con `#admin=off` o desde el propio menú. Muestra un botón flotante "Admin" con las 6 áreas de miembros. No escribir la clave en el repo ni en CLAUDE.md.

## Agentes

Los subagentes del proyecto viven en `.claude/agents/` (excluido de git): investigador, redactor, revisor, entrenador, nutricionista, disenador-web y editor-video.

## Repositorio

Publicado en `github.com/isaac971219-tech/My-First-Project`, con GitHub Pages activo en `https://isaac971219-tech.github.io/My-First-Project/`. `.claude/` está excluido vía `.gitignore` (contiene credenciales locales de Claude Code).
