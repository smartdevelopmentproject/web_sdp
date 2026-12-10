# AGENTS.md

Prototipo web estático de SDP (Smart Development Projects). Ver `README.md` para la guía de uso y los pendientes de producción.

## Estado y ejecución

- Sitio estático: HTML5, CSS3 y JavaScript sin frameworks, sin build, sin gestor de paquetes y sin tests en el repo.
- No hay comandos de build, lint ni test. Para verificar cambios: abrir `index.html` o servir con `python -m http.server 8080` desde `D:\sdp\SDP`.
- No es un repositorio git. No ejecutes comandos `git`.
- Mantén el funcionamiento con `file://`: no uses `fetch`, módulos ES ni rutas absolutas `/`.
- `Propuesta Servicios.docx` es binario: no lo edites con `edit` ni `write`.

## Mapa del código

- `index.html`, `servicios.html`, `servicio.html`, `portafolio.html`, `productos.html`, `nosotros.html`, `contacto.html`: páginas. Cada una declara `data-page` en `<body>`.
- `assets/js/data/*.js`: contenido bilingüe (`{ es, en }`). Son la fuente de verdad de servicios, productos, proyectos y FAQ.
- `assets/js/i18n/es.js` y `en.js`: diccionarios planos. Toda clave nueva debe existir en ambos archivos.
- `assets/js/app.js`: única lógica de la app. Inyecta cabecera, pie, botón de WhatsApp y diálogo; renderiza contenedores con `data-render`; gestiona idioma, formulario y revelado.
- Orden de carga obligatorio en cada página: `data/*.js` -> `i18n/*.js` -> `app.js`, todos con `defer`.
- `assets/css/base.css` (tokens, tipografía, botones) y `components.css` (componentes y responsive).

## Reglas al modificar

- Para agregar una página: incluir `data-page`, añadir la entrada a `NAV` y, si aplica, a `PAGE_NAV` en `app.js`, y agregar `meta.<pagina>.title` y `.description` en ambos idiomas.
- `data-i18n` reemplaza `textContent`: no lo pongas en elementos que contengan iconos u otros hijos. Usa `data-i18n-attr="attr:clave"` para atributos.
- Los textos generados por JavaScript deben pasar por `esc()` y por `t()` o `L()`.
- Proyectos y productos son **contenido demostrativo**. No los presentes como clientes, resultados ni productos reales, y mantén las etiquetas `badge.demo` / `badge.example`. Las tecnologías de proyectos quedan `tech: []` hasta confirmarlas.
- No inventes políticas comerciales, plazos, precios ni certificaciones. No muestres precios públicos ni agregues carrito o pagos.
- El formulario no envía datos: solo abre `wa.me` o `mailto:`. No simules un envío exitoso.
- Logotipos: usar los archivos de `assets/img/brand/` sin redibujar ni deformar. El original de `IMAGENES_SDP/` no se modifica.

## Trampas de CSS conocidas

- Logotipo oscuro (`sdp-logo-dark.png`, fondo negro): usa `mix-blend-mode: screen`. Requiere un fondo opaco en su contenedor, por eso la cabecera tiene fondo sólido.
- `backdrop-filter` en un ancestro rompe los elementos `position: fixed` hijos. Por eso `.site-header.is-open` lo desactiva para el menú móvil.
- `drop-shadow` sobre el PNG del logotipo genera un halo rectangular. No lo uses en la imagen.
- Las animaciones de revelado dependen de `html.js`, que se añade en el `<head>`. Respeta `prefers-reduced-motion`.

## Fuentes y entorno

- Barlow y Barlow Condensed están autoalojadas en `assets/fonts/` (subconjunto latino) y se declaran en `assets/css/fonts.css`.
- Verificado en Chrome con escritorio y móvil simulado, en español e inglés. No se probó en otros navegadores.
