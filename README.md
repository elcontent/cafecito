# Cafecito

Manual interactivo de espresso para la HiBREW H10A: café cubano, Turquino, recetas por tueste y origen, controles de la máquina y calculadora de extracción.

## Requisitos de desarrollo

Node.js 22+ y npm. No hay backend ni dependencias de terceros.

## Instalación, verificación y build

```bash
npm ci
npm run check
npm test
npm run build
```

El build recrea `dist/` con `index.html`, `styles.css`, `app.js` y `LICENSE`. Se copia el contenido estático sin transpilación ni minificación: no son necesarias para esta aplicación. `dist/` es un artefacto generado y no se versiona.

## Vista previa

Abrir `dist/index.html` o servir la salida (Python es opcional, solo para vista previa):

```bash
python3 -m http.server 8000 --directory dist
```

Visitar http://localhost:8000.

## Hosting estático

- Comando de instalación: `npm ci`.
- Comando de build: `npm run build`.
- Directorio de publicación: `dist`.
- Framework: ninguno. No se requiere proceso Node en producción, API, variables de entorno ni configuración SPA.

### Vercel

`vercel.json` fija los valores anteriores, así que al importar el repositorio no hay que configurar el build ni variables de entorno. La rama de producción es `main`; las demás ramas generan despliegues de vista previa.

Consultar `AGENTS.md` para Gitflow, seguimiento de issues y criterios de calidad. Las recetas son orientativas; la documentación de referencia se enlaza en el manual.
