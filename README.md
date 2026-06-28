# Caja Piura — Homebanking React

Frontend visual rediseñado con identidad bancaria moderna inspirada en Caja Piura, sin copiar literalmente su sitio web y sin modificar la lógica conectada.

## Cómo ejecutar

```bash
npm install
npm run dev
```

## Cómo compilar

```bash
npm run build
```

Build verificado correctamente con Vite.

## Variables de entorno

El proyecto usa `.env.example` como plantilla:

```env
VITE_BASE_URL=http://localhost:8002
```

Copia este archivo como `.env` en tu equipo local si necesitas cambiar la URL del backend. No se incluye ningún `.env` real en este ZIP.

## Colores usados

- Azul principal: `#003A70`
- Azul oscuro: `#002B55`
- Azul medio: `#005BAA`
- Amarillo acento: `#F4B000`
- Fondo claro: `#F7F9FC`
- Texto oscuro: `#1F2937`
- Texto suave: `#6B7280`
- Bordes: `#E5E7EB`

El amarillo se usa solo como acento visual para llamadas a la acción, badges y detalles decorativos.

## Archivos modificados

- `src/index.css`: rediseño visual general, landing, login, dashboard cliente, cards, tablas, botones, responsive y microinteracciones.
- `src/components/ui/Logo.jsx`: nuevo logo SVG abstracto alineado a Caja Piura.
- `src/pages/LandingPage.jsx`: textos de marca y colores de productos ajustados al nuevo estilo.
- `src/pages/LoginPage.jsx`: eliminación de credenciales visibles de prueba y mensaje de seguridad.
- `src/components/layout/PublicHeader.jsx`: marca actualizada.
- `src/components/layout/PublicFooter.jsx`: marca, contacto y texto legal actualizados.
- `src/App.jsx` y comentarios internos de componentes UI: limpieza de referencias visuales anteriores.
- `public/favicon.svg`: favicon SVG actualizado.
- `package.json` y `package-lock.json`: nombre/descripción del proyecto actualizados.

## Dónde colocar imágenes

Puedes colocar imágenes, SVG o PNG institucionales en:

```text
public/assets/caja-piura/
```

El diseño no depende de imágenes externas. Si no agregas imágenes, la interfaz mantiene bloques abstractos profesionales sin mostrar textos de ruta, nombres de archivo ni avisos visibles.

## Alcance respetado

No se modificaron servicios API, hooks, rutas funcionales, endpoints, autenticación ni acciones de botones. Los cambios son visuales y de limpieza de marca.


## Ajuste visual adicional
- Se retiró la franja multicolor superior y de login. Fue reemplazada por una línea institucional sobria con acento amarillo.
- En Core Bancario se corrigió la ilustración de bandera para representar la bandera del Perú: rojo, blanco y rojo.
