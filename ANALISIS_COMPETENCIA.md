# Análisis público de Emorfin y aplicación a Malphine Project

Fecha: 30 de noviembre de 2026
Objetivo: identificar prácticas de captación de clientes aplicables a `malphine-website-v2`, sin copiar marca, textos, recursos visuales ni código del competidor.

## Alcance y evidencia

Se revisó la parte pública de `https://emorfincv.web.app/` y sus páginas públicas de experiencia, preguntas frecuentes y blog.

REA ejecutó una navegación controlada de la portada, con espera de 1.5 segundos, y retuvo DOM, accesibilidad y metadatos/cuerpos de red seleccionados:

- Evidencia principal: `ev_1afaa6bbffcbaac80f0e4e126c0ed5a4b836d4652dad4dae8c5667ff1067a7d3`.
- Vista de transacciones: `ev_1398ba36d6f0e9f4c5feefda3820df0feb344b3405a54879ecdb5f7a1ef6df8f`.
- Nueve transacciones observadas; todas con respuestas de clase 2xx. Orígenes observados: sitio, Google Tag Manager y Google Analytics.
- La captura corresponde a una reproducción controlada, no a una auditoría exhaustiva de todas las páginas o al comportamiento de cada usuario.
- Los cuerpos de respuesta obtenidos mediante Playwright no garantizan equivalencia con los bytes de red originales; REA no proporcionó pilas de iniciación de solicitudes.

También se comprobó el HTML público, `robots.txt` y `sitemap.xml` mediante solicitudes HTTP y se contrastó el contenido visible en BrowserOS.

## Observaciones del competidor

1. **Oferta principal concreta:** presenta primero un agente comercial con funciones específicas, no solamente una lista amplia de tecnologías.
2. **CTA directo y repetido:** utiliza WhatsApp con mensajes prellenados según la intención del visitante y mantiene un acceso flotante.
3. **Reduce riesgo percibido:** ofrece una primera llamada de 20 minutos sin costo y explica sus etapas antes del desarrollo.
4. **Precios y límites visibles:** publica implementación, mantenimiento, costos externos y funciones que no están incluidas.
5. **Contenido que resuelve objeciones:** preguntas frecuentes específicas, experiencia, portafolio/demos y artículos educativos.
6. **SEO más completo:** título orientado a servicio y ubicación, canonical, Open Graph, Twitter Cards, JSON-LD para organización/servicio/FAQ, robots, sitemap, versiones por idioma y contenido para búsquedas locales.
7. **Medición:** en la ventana observada se cargó Google Analytics 4 y se registró una solicitud `page_view`. No se concluyó qué eventos de conversión mide ni cómo los configura.

## Brechas de Malphine antes de los cambios

- Mensaje principal atractivo, pero general y poco orientado al resultado comercial.
- Servicios sin CTA contextual y conceptos con flechas que no abrían ninguna acción.
- Formulario dependiente de `mailto:` y sin alternativa cuando no existe cliente de correo.
- Sin teléfono opcional, URL del sitio actual, expectativas del siguiente paso o enlace contextual a privacidad.
- Aviso de privacidad incompleto y notas internas visibles en contacto.
- SEO social y datos estructurados incompletos; sin robots ni favicon declarado.
- Menú móvil con estado accesible inconsistente y contenido que podía quedar oculto si fallaba JavaScript.

## Cambios implementados

- Hero orientado a convertir visitas en oportunidades y beneficios comerciales claros.
- CTA en cada servicio y concepto, con preselección automática del tipo de proyecto.
- Formulario con teléfono opcional, URL para rediseños, consentimiento enlazado a privacidad y campos opcionales identificados.
- Acciones separadas para preparar correo y copiar la solicitud, incluyendo alternativa de copiado manual.
- Expectativas del proceso de propuesta junto al formulario y nueva FAQ sobre su contenido.
- Metadatos SEO/sociales, favicon, JSON-LD coherente con el contenido visible y `robots.txt`.
- `privacy.html` actualizado al comportamiento real y marcado `noindex, nofollow` mientras faltan datos legales.
- Fallback sin JavaScript, foco visible, mejor contraste y menú móvil con ARIA consistente.

## Segundo competidor revisado: Alexis Websites

Se revisó la parte pública de `https://alexiswebsites.com.mx/`. REA ejecutó otra navegación controlada de la portada con espera de 1.5 segundos y retuvo DOM, accesibilidad y metadatos/cuerpos de red seleccionados:

- Evidencia principal: `ev_cbd42d7d0a74c78504362cd87eb2912ffb29e6895b0ed6e7b97547e4c9a4f53a`.
- 19 transacciones observadas; 17 con respuestas de clase 2xx y 2 sin clasificación final por no haber terminado antes del corte.
- Todos los recursos observados pertenecen al mismo origen. No se detectaron Google Analytics ni otros proveedores en la ventana capturada.
- El sitio está construido con Next.js y carga 11 scripts propios, una hoja de estilos y recursos locales.

### Observaciones del competidor

1. **Contacto directo y visible:** WhatsApp con mensaje prellenado, teléfono y correo en la misma sección, además de enlaces públicos en el pie.
2. **Prueba real con enlaces:** muestra proyectos publicados con descripción, categoría y enlace a cada sitio. Incluye proyectos de negocio y una tienda demo.
3. **Claridad sobre alcance:** explica que el precio depende del tipo de sitio, secciones y funciones, sin prometer cifras.
4. **Confianza personal:** incluye formación, stack, GitHub y LinkedIn.
5. **Interacción social:** incorpora comentarios verificados, aunque con un sistema de autenticación visible que añade complejidad y posibles fallos de UX.
6. **SEO menos completo que Emorfin:** no se observaron canonical, JSON-LD ni Twitter Card; `og:url` apunta a un dominio distinto (`alexissanchez.vercel.app`).

### Hallazgo adicional aplicado

Como Malphine ya tiene proyectos publicados, la sección de conceptos visuales se sustituyó por proyectos reales enlazables, con descripción y tecnologías, sin presentarlos como clientes ni como resultados medidos. También se añadió una lista de tecnologías utilizadas.

## Pendientes que requieren datos reales del negocio

1. Confirmar correo y añadir WhatsApp con mensajes prellenados por servicio.
2. Definir si se ofrecerá una valoración gratuita, su duración y el plazo de respuesta.
3. Decidir precios o rangos publicables y plazos orientativos reales.
4. Añadir proyectos publicados, resultados verificables y perfiles profesionales; no inventar testimonios o cifras.
5. Completar identidad, contacto y procedimiento de derechos en privacidad; después retirar `noindex`.
6. Al tener dominio, añadir canonical, `og:url`, imagen social absoluta, `sitemap.xml` y URLs en JSON-LD.
7. Si se incorpora analítica, configurar eventos de CTA, inicio y envío confirmado; actualizar privacidad. Un clic en correo o WhatsApp no equivale a un lead confirmado.
8. Para captar y almacenar leads directamente, conectar un endpoint/proveedor de formularios con protección antispam y estados de éxito reales.
