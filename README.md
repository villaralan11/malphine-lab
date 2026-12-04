# Malphine Lab — Sitios web que convierten

> **Estudio de diseño y desarrollo web** — Landing pages, webs empresariales, catálogos y tiendas. Diseño con intención, tecnología que escala.

[![Demo](https://img.shields.io/badge/Demo-Live-brightgreen)](https://villaralan11.github.io/malphine-lab/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Deploy: GitHub Pages](https://github.com/villaralan11/malphine-lab/actions/workflows/pages.yml/badge.svg)](https://github.com/villaralan11/malphine-lab/actions/workflows/pages.yml)

## 📸 Vista Previa

### Hero (Desktop)
![Malphine Lab - Hero Desktop](previews/desktop-hero.png)

### Hero (Móvil)
![Malphine Lab - Hero Móvil](previews/mobile-hero2.png)

### Página Completa
![Malphine Lab - Página Completa](previews/desktop-full3.png)

## 🚀 Características

- **Hero inmersivo** — Título con degradado animado, orbs con blur flotando, spotlight que sigue el cursor, parallax al scroll, chips glass con iconos
- **Preloader** breve con logo (respeta `prefers-reduced-motion`)
- **Navegación inteligente** — Header glass al scroll, link activo según sección visible (IntersectionObserver), menú móvil full-screen con animación escalonada
- **Video ambiental** — Solo reproduce cuando es visible (ahorra datos)
- **Micro-interacciones** — Brillo en botones, tilt 3D sutil en tarjetas, brillo diagonal en proyectos, flechas deslizantes
- **Servicios** — 4 tarjetas (landing, web empresarial, catálogo/tienda, mantenimiento) con tags y CTAs
- **Proceso** — 4 pasos visuales (Descubrimos → Diseñamos → Desarrollamos → Lanzamos)
- **Proyectos** — producto real en producción (Estudia AI) + 2 conceptos con visuales generados (Casa Marea, Objeto Común)
- **Paquetes** — 3 niveles (Landing / Web empresarial / Catálogo) con plan destacado con borde degradado
- **FAQ** — 6 preguntas con acordeón accesible (icono rota y se rellena al abrir)
- **Cotización** — Formulario glass con validación, preselección de plan desde botones, canales Messenger/Facebook/correo
- **Footer** — Wordmark gigante con degradado, año dinámico
- **Accesibilidad completa** — Skip-link, foco visible, ARIA, `prefers-reduced-motion`, semántica HTML5
- **Performance** — Sin build, CSS/JS modulares, fuentes preconectadas, imágenes WebP/AVIF

## 🛠️ Stack Tecnológico

- **HTML5** semántico
- **CSS3** — Custom Properties, Grid/Flexbox, animaciones nativas, `animation-timeline: view()` (fallback IntersectionObserver)
- **Vanilla JavaScript (ES6+)** — Módulos, IntersectionObserver, eventos pasivos
- **Fuentes**: Space Grotesk (display) + Manrope (body) + DM Mono (mono) — Google Fonts
- **Iconos**: SVG inline
- **Video**: MP4 (ambient) + poster WebP

## 📁 Estructura del Proyecto

```
malphine-lab/
├── index.html              # Página principal
├── package.json            # Scripts (dev server)
├── app.config.ts           # Configuración de la app
├── assets/
│   ├── logo-symbol.png     # Logo SVG → PNG
│   ├── hero-clean.webp     # Hero desktop
│   ├── hero-clean-mobile.webp  # Hero móvil
│   └── generated/          # Assets generados (video, tiles, poster)
├── src/
│   ├── styles.css          # Estilos completos (419 líneas)
│   └── main.js             # Interacciones (164 líneas)
├── previews/               # Capturas para README
│   ├── desktop-hero.png
│   ├── mobile-hero2.png
│   └── desktop-full3.png
├── .github/workflows/pages.yml  # Deploy automático
├── TODO.md                 # Pendientes
├── LICENSE                 # MIT License
└── README.md
```

## 🌐 Deploy

### GitHub Pages (Automático)
```bash
# En cada push a master/main:
https://villaralan11.github.io/malphine-lab/
```

### Vercel (Drag & drop)
1. Arrastra la carpeta a [vercel.com/drop](https://vercel.com/drop)
2. ¡Listo! URL tipo `https://malphine-lab-xxxx.vercel.app`

### Netlify
1. Arrastra la carpeta a [app.netlify.com/drop](https://app.netlify.com/drop)

### Desarrollo local
```bash
python3 -m http.server 3000
# Abre http://localhost:3000
```

## 📝 Secciones Incluidas

| Sección | ID | Descripción |
|---------|-----|-------------|
| Hero | `#inicio` | Título animado, orbs, spotlight, chips, parallax, scroll indicator |
| Marquee | — | Especialidades en loop animado |
| Materiales en movimiento | — | Video ambiental + 3 tiles visuales |
| Servicios | `#servicios` | 4 tarjetas: Landing, Web empresarial, Catálogo/tienda, Mantenimiento |
| Manifiesto | — | Filosofía con animación rotativa de fondo |
| Proceso | `#proceso` | 4 pasos: Descubrimos → Diseñamos → Desarrollamos → Lanzamos |
| Proyectos | `#proyectos` | **Estudia AI** (producto real, fullstack con IA) + 2 conceptos: Casa Marea, Objeto Común |
| Paquetes | `#paquetes` | 3 niveles con plan destacado (borde degradado) |
| Cita | — | Quote animada con comilla gigante rotativa |
| FAQ | `#faq` | 6 preguntas acordeón accesibles |
| Contacto / Cotización | `#contacto` | Formulario glass + canales (Messenger, Facebook, correo) |

## 🎨 Paleta de Colores

```css
/* Tinta profunda */
--ink: #0A0D0F;          /* Negro principal */
--ink-2: #0E1418;        /* Negro elevado */
--ink-3: #121A1F;        /* Negro tarjetas */

/* Papel / claros */
--paper: #F4F6F5;        /* Blanco roto principal */
--cream: #EAE6DB;        /* Crema para acentos */

/* Gradiente aqua → teal (marca) */
--teal: #46868D;         /* Teal principal */
--deep: #275D64;         /* Teal oscuro */
--aqua: #8FE7D4;         /* Aqua brillante */
--grad: linear-gradient(105deg, #A9F2DF 0%, #57B3AE 55%, #3E7C84 100%);
--grad-deep: linear-gradient(105deg, #2A5C63 0%, #46868D 60%, #6FB5AE 100%);

/* Líneas / bordes */
--line: rgba(244,246,245,.14);
--line-strong: rgba(244,246,245,.26);
--dark-line: rgba(10,13,15,.14);

/* Texto muted */
--muted-l: rgba(244,246,245,.62);  /* Sobre oscuro */
--muted-d: rgba(10,13,15,.66);     /* Sobre claro */

/* Tipografía */
--display: 'Space Grotesk', sans-serif;
--body: 'Manrope', sans-serif;
--mono: 'DM Mono', monospace;

/* Sistema */
--radius: 16px;
--radius-sm: 10px;
--ease: cubic-bezier(.22,.7,.24,1);
--shadow-lift: 0 18px 50px rgba(5,10,12,.14);
```

## 📱 Responsive Breakpoints

- **Desktop**: ≥ 1080px
- **Tablet**: 820px – 1080px
- **Móvil**: < 820px (menú full-screen, hero adaptado, grids a 1 col)

## 🔧 Personalización

### Cambiar colores
Edita las variables CSS en `:root` (líneas 5-18 en `src/styles.css`)

### Cambiar textos/contenido
Modifica directamente `index.html`

### Cambiar imágenes/video
Reemplaza archivos en `assets/` y `assets/generated/`

### Conectar formulario a backend
- El formulario usa `mailto:` por defecto (líneas 102-118 en `src/main.js`)
- Para API propia: cambia el listener `submit` en `src/main.js`
- Endpoints sugeridos: Formspree, Netlify Forms, EmailJS, tu API

### Añadir Google Analytics / Pixel
Inserta tu código antes del `</head>` en `index.html`

## 📄 Licencia

MIT License — úsalo libremente para tu portafolio o proyectos comerciales.

---

**Hecho con intención en México** — [Malphine Lab](https://github.com/villaralan11/malphine-lab)