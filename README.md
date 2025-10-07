# Página interactiva "¿Me perdonas?"

Contenido
- `index.html` - Página principal con GIF, título y opciones "SI" / "NO".
- `no1.html`, `no2.html` - Variantes con botones más grandes y comportamiento interactivo.
- `style.css` - Estilos globales y clases para botones grandes.
- `script.js` - Lógica para el comportamiento del botón "NO": movimiento aleatorio, re-aplicación de listeners y preservación de estilos.

Cómo ejecutar
1. Abrir `index.html` o `no1.html` / `no2.html` en un navegador moderno (Chrome, Edge, Firefox).
2. Para desarrollo local se recomienda usar un servidor estático (por ejemplo VSCode Live Server). En Windows PowerShell:

```powershell
# Desde la carpeta del proyecto
# Si tienes instalado 'live-server' (npm):
live-server .
# O usa la extensión Live Server de VSCode y pulsa "Go Live".
```

Qué se implementó
- Estilos inspirados en TikTok: fondo degradado, botones con gradiente y sombras.
- Clases para botones grandes (`.btn-big`, `.btn-si`, `.btn-no`).
- `script.js` reforzado:
  - Selección flexible del botón "NO".
  - Movimiento aleatorio con `position: fixed` para asegurar visibilidad.
  - Copia de estilos computados a inline para que el botón no pierda apariencia.
  - `MutationObserver` y `setInterval` para re-aplicar listeners/estilos si alguien modifica el DOM desde DevTools.
  - Detección básica de DevTools (no fiable) que escribe advertencias en consola.

Limitaciones importantes
- Todas las protecciones están en cliente (JavaScript). Un usuario con conocimientos puede modificar el comportamiento desde DevTools y el navegador no permite bloquear eso desde el cliente.
- Para seguridad funcional real (acciones que deban ser confiables) es necesario validar en el servidor.

Siguientes mejoras sugeridas
- Añadir validación o registro server-side para guardar respuestas.
- Añadir animaciones y sonidos al botón "SI".
- Minificar/obfuscar `script.js` si quieres dificultar manipulaciones (no es una garantía de seguridad).
