# Portafolio — Fabricio Riascos

Sitio web de portafolio personal construido con **Vite + React + Tailwind CSS**.
Tema oscuro estilo terminal/dev, responsive y 100% estático.

## Requisitos

- Node.js 16 o superior
- npm

## Correr en local

```bash
npm install
npm run dev
```

Abre la URL que muestra la terminal (por defecto `http://localhost:5173/portafolio/`).

## Build de producción

```bash
npm run build
```

El resultado queda en la carpeta `dist/`. Puedes previsualizarlo con:

```bash
npm run preview
```

## Deploy a GitHub Pages

El proyecto ya está configurado con `base: '/portafolio/'` en `vite.config.js` y el paquete `gh-pages`.

```bash
npm run deploy
```

Esto hace el build y publica `dist/` en la rama `gh-pages`. Luego, en GitHub:

1. Ve a **Settings → Pages** del repositorio.
2. En **Source**, selecciona la rama `gh-pages` (carpeta `/root`).
3. El sitio quedará disponible en `https://fabricio-riascos.github.io/portafolio/`.

## Deploy a Vercel (alternativa)

Importa el repo en [vercel.com](https://vercel.com) — detecta Vite automáticamente.
Si lo publicas en Vercel, cambia `base: '/portafolio/'` por `base: '/'` en `vite.config.js`.

## Estructura

```
src/
├── App.jsx              # Composición de la página
├── main.jsx             # Punto de entrada
├── index.css            # Tailwind + estilos globales
└── components/
    ├── Header.jsx       # Barra de navegación fija
    ├── Hero.jsx         # Presentación principal
    ├── About.jsx        # Sección "Sobre mí"
    ├── Projects.jsx     # Tarjetas de proyectos
    ├── Contact.jsx      # Botones de LinkedIn y GitHub
    ├── Footer.jsx       # Pie de página
    ├── Reveal.jsx       # Animación de aparición al hacer scroll
    └── SectionTitle.jsx # Títulos de sección estilo terminal
```
