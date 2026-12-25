# MyCV — `agent.run(cv)`

CV interactivo presentado como un agente de IA que construye la página en vivo.
HTML/CSS/JS puro, sin build: se publica directamente con GitHub Pages.

## Editar contenido
Todo el contenido está en [`data/cv-data.js`](data/cv-data.js):
- `profile` — nombre, rol, links, "system prompt", skills y experiencia (`experience[]`).
- `projects` — proyectos; `featured: true` los muestra también en la sección de agentes.
  Campos opcionales: `private` (sin enlace al repo), `branch` (enlaza esa rama en vez de la principal),
  `demo` (enlace a una web), `stage: "concept"` y `status: { text, running }` (línea de estado; con `running`, animada).
- `categories` — filtros de proyectos; cada proyecto usa una de sus claves en `category`.
- `ui` — textos de la interfaz en ES/EN.

Cada texto traducible es `{ es: "...", en: "..." }`.

## Ver en local
```bash
python3 -m http.server 8000   # http://localhost:8000
```
(o abre `index.html` directamente en el navegador)

## Publicar en GitHub Pages
Settings → Pages → *Build and deployment* → Source: **Deploy from a branch** →
rama `main` (o la que quieras) y carpeta `/ (root)`.
URL: `https://juandgm13.github.io/MyCV/`
