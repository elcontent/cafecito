# AGENTS.md — Cafecito

## Alcance y arquitectura

Web en castellano dedicada al espresso y la HiBREW H10A, con énfasis en el café cubano. HTML semántico, CSS responsive y JavaScript sin dependencias externas obligatorias. No añadir backend, cuentas, analytics, frameworks, infraestructura ni despliegues sin autorización. Usar npm y Node.js 22+ para construir la web estática en dist/. No añadir dependencias de ejecución innecesarias. Mantener la calculadora separable en funciones puras. Conservar la licencia existente.

## Gitflow obligatorio

- `main`: producción; `develop`: integración.
- Antes de iniciar trabajo, revisar estado remoto y local, ramas, issues, convenciones y cambios ajenos. Partir de `develop` actualizado.
- Crear ramas `feature/*`, `fix/*`, `refactor/*`, `chore/*`, `docs/*` o `test/*` desde `develop` según el alcance. No usar `codex/*`.
- Las ramas `release/*` se crean desde `develop` para cierres de versión autorizados; integrar los cambios correspondientes en main y develop mediante merge commits cuando se autorice.
- Integrar exclusivamente con merge commit (no fast-forward en integraciones, no squash ni rebase). No reescribir historial ni realizar force push.
- No hacer commits directos a main ni develop salvo inicialización explícitamente autorizada.
- Commits pequeños, descriptivos, preferiblemente Conventional Commits; vincular issue. Subir los cambios a la rama remota de trabajo (push obligatorio).
- No abrir PR, fusionar, etiquetar releases, publicar ni desplegar sin autorización. No cambiar protecciones, settings ni infraestructura sin permiso.

## Issues: registro principal

1. Crear o reutilizar una issue antes de ejecutar trabajo acordado; evitar duplicados.
2. Registrar alcance, requisitos, criterios de aceptación y decisiones técnicas. La issue es el registro principal de tareas, funcionalidades, bugs y resolución.
3. Documentar avances relevantes, cambios, commits, resultados de pruebas y bloqueos.
4. Cerrar como completed únicamente cuando la tarea esté efectivamente resuelta y verificada; si queda integración o comprobación pendiente, mantener abierta e indicarlo.
5. No inventar resultados de pruebas. Distinguir implementado, revisado, probado e integrado.

## Calidad

- Mantener la web accesible con teclado, HTML semántico, etiquetas de formularios, contraste suficiente, tablas desplazables y diseño móvil/escritorio.
- Diseño glass sobrio, inspirado en interfaces Apple, con fichas descriptivas, ilustraciones reconocibles y avisos en banners o notificaciones discretas; evitar retículas rígidas. Café cubano de especialidad por lote, clasificación y tueste, sin catálogos de marcas comerciales ni preparaciones confundidas con tipos de grano. No inventar datos del fabricante. Verificar los controles y especificaciones con el manual y enlazar las fuentes; distinguir recetas heurísticas de mediciones. Tueste real prevalece sobre origen o marca.
- Validar números y límites; no confundir ml programados con g de bebida. Los 20 bar nominales no son un objetivo. No recomendar azúcar en el portafiltro.
- Antes de entregar, ejecutar `npm ci`, `npm run check`, `npm test` y `npm run build`; comprobar navegación, controles, actualización de resultados, copia y diagnóstico en móvil y escritorio si existe navegador. Registrar resultados y limitaciones en la issue.
- Servir localmente la salida con `python3 -m http.server 8000 --directory dist`. Publicar solo dist/ cuando exista autorización. Mantener dist/ y node_modules/ fuera de Git; conservar package-lock.json. No exigir instalación para consultar el manual.
