# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

Personal portfolio website for Vincent van Bruggen, showcasing game development projects. Built as a React SPA using TypeScript, Vite, React Router, and `styled-components`, with Markdown-driven project pages (`react-markdown`), Framer Motion animations, and `tsparticles`.

## Common Commands

```powershell
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## Architecture Overview

### Core Structure
- **Single Page Application**: Uses React Router (`BrowserRouter` + GitHub Pages `public/404.html` SPA fallback) with two routes:
  - `/` - Main portfolio page composed from `src/sections/` (`Hero`, `About`, `Projects`, `Philosophy`, `Contact`)
  - `/projects/:slug` - Markdown-driven project detail pages rendered via `DynamicProjectPage` -> `ProjectPage` -> `MarkdownRenderer`
- **Single Source of Truth for Projects**: All project metadata and writeups live in `src/content/projects/*.md`. `src/data/projects.ts` loads them via `import.meta.glob` and `src/utils/parseFrontmatter.ts`, sorting by `order`.
- **Styling System**: `styled-components` with centralized theme tokens in `src/styles/theme.ts`, global styles in `src/styles/GlobalStyle.ts`, and JetBrains Rider-inspired syntax highlighting in `src/styles/riderTheme.ts`.

### Key Directories
- `src/content/projects/`: Markdown project files with YAML frontmatter
- `src/templates/`: `project-template.md` and documentation for adding new projects
- `src/components/`: Reusable UI components (`Header`, `MarkdownRenderer`, `ProjectCard`, `ProjectPage`, `DynamicProjectPage`, `Section`)
- `src/sections/`: Landing page sections (`Hero`, `About`, `Projects`, `Philosophy`, `Contact`)
- `src/data/`: Vite glob loader (`projects.ts`)
- `src/utils/`: Browser-safe `parseFrontmatter.ts` and `media.ts` helpers
- `public/`: Static assets and `404.html` SPA redirect
