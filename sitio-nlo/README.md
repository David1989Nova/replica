# Sitio NOVA LUX ORDO · plantilla base

Sitio estático (HTML, CSS y un poco de JavaScript) sin dependencias. Para verlo, abre `index.html` en el navegador.

## Estructura de la página de inicio

1. **Encabezado fijo**: botón de menú (☰) a la izquierda, logo al centro, cuenta y buscador a la derecha.
2. **Menú a pantalla completa** con cuatro columnas de enlaces.
3. **Portada** con titular, texto y botón.
4. **Destacados**: texto a la izquierda y carrusel de tarjetas (productos, cursos o servicios).
5. **Dos columnas** en franja oscura (dos servicios o herramientas).
6. **Llamado a la acción** centrado.
7. **Segundo llamado** en franja oscura con color alterno.
8. **Beneficios**: imagen y lista con viñetas.
9. **Últimas publicaciones** en carrusel.
10. **Boletín**: formulario de suscripción.
11. **Pie de página** con columnas de enlaces, redes y textos legales.
12. **Buscador** emergente y **aviso de cookies**.

## Cómo personalizarlo

- **Colores y tipografías**: cambia las variables al inicio de `css/styles.css` (bloque `:root`). No hace falta tocar nada más.
- **Logo**: en `index.html`, reemplaza el texto `Nova Lux Ordo` del encabezado por `<img src="img/logo.svg" alt="NOVA LUX ORDO" />`.
- **Foto de portada**: añade `style="--hero-imagen: url('img/portada.jpg')"` a la etiqueta `<section class="hero">`.
- **Imágenes de tarjetas**: guarda tus fotos en `img/` y cambia el `src` de cada `<img>`. Las imágenes `relleno-*.svg` son solo de muestra.
- **Textos y enlaces**: todos están en `index.html`, separados por comentarios con el nombre de cada sección.
- **Boletín**: cambia el `action` del formulario por la dirección que te dé tu servicio de correo.

## Tipografías

Por defecto usa las fuentes del sistema. Para usar fuentes web, añade su `<link>` en el `<head>` y escribe su nombre en `--fuente-texto` y `--fuente-titulos`.
