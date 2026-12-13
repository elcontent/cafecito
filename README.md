# Cafecito

Manual interactivo de espresso para la HiBREW H10A: café cubano, Turquino, recetas por tueste y origen, controles de la máquina y calculadora de extracción.

## Uso local

Abrir `index.html` o servir la carpeta:

```bash
python3 -m http.server 8000
```

Visitar http://localhost:8000. La web no necesita backend, dependencias npm ni servicios de terceros.

## Verificación

Con Node.js 18 o posterior:

```bash
node --check app.js
node --test app.test.cjs
```

Consultar `AGENTS.md` para Gitflow, seguimiento de issues y criterios de calidad. Las recetas son orientativas; la documentación de referencia se enlaza en el manual.
