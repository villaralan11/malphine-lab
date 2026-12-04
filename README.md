# Malphine Lab — Rediseño v3

Sitio estático rediseñado (más atractivo, moderno y con más interacción) manteniendo todo el contenido original: servicios, proceso, proyectos, paquetes, FAQ y contacto.

Correr: `python3 -m http.server 3000` y abrir http://localhost:3000
Assets en `assets/`, estilos en `src/styles.css`, JS en `src/main.js`.

## Qué cambió en el rediseño

- **Nuevo sistema visual**: paleta refinada (tinta profunda, papel, gradiente aqua→teal), bordes redondeados, glassmorphism en header/chips/campos y sombras suaves.
- **Hero renovado**: título con degradado animado, orbs con blur flotando, spotlight que sigue el cursor, chips glass con iconos SVG, parallax de la imagen al hacer scroll e indicador de scroll animado.
- **Preloader** breve con el logo (no bloquea la carga y respeta `prefers-reduced-motion`).
- **Navegación**: header fijo con fondo glass al hacer scroll, subrayado animado y **link activo** según la sección visible (IntersectionObserver).
- **Micro-interacciones**: brillo que barre los botones al hover, flechas que se deslizan, tarjetas de proyectos y paquetes con **tilt 3D sutil**, brillo diagonal en las tarjetas de proyecto.
- **Paquetes**: plan destacado con **borde degradado** y badge; tarjetas con lift al hover.
- **FAQ**: icono circular que rota y se rellena; apertura suave donde el navegador soporta `interpolate-size`.
- **Formulario**: campos glass con anillo de foco aqua, checkbox personalizado y canales de contacto con iconos.
- **Footer**: wordmark gigante con degradado y año dinámico.
- **Video ambiental**: solo se reproduce cuando es visible (ahorra datos).
- **Aparición por scroll con stagger** (retraso progresivo por elemento en cada grupo).
- **Responsive verificado** en 1440px, 390px y 375px sin overflow horizontal; menú móvil full-screen con animación escalonada.
- **Accesibilidad**: skip-link, foco visible, `aria-expanded` en el menú, soporte completo de `prefers-reduced-motion`.

Todo el contenido e información de contacto original se mantiene sin cambios (Messenger/Facebook, hola@malphinelab.mx, paquetes sin precios públicos).
