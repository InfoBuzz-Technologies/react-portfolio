# Not a Portfolio — Student Starter

A cinematic Next.js portfolio template with GSAP scroll animations, a Three.js WebGL project matrix, and a topographic hero background.

## Getting Started

```bash
npm install
npm run dev
```

---

## How to Customise

**There is only one file you need to edit:**

```
src/data/config.ts
```

Open it and change:

| Field | What it controls |
|---|---|
| `OWNER` | Your name, location, email, GitHub, LinkedIn, resume link |
| `HERO` | The two big words and the quote on the hero section |
| `ABOUT.bio` | Your bio paragraph in the Journey section |
| `ABOUT.techCategories` | The tech stack shown in the terminal panel |
| `SERVICES` | The three capability rows and their preview images |
| `FEATURED_PROJECTS` | The 4 cards shown in the 3D homepage matrix |
| `WEB_PROJECTS` | Creative Web archive list |
| `MOBILE_PROJECTS` | Mobile Apps archive list |
| `SYSTEMS_PROJECTS` | Systems & Tools archive list |

---

## Adding a Project Detail Page

1. Create a component in `src/components/projects/MyProject.tsx`
2. Open `src/app/projects/[id]/page.tsx`
3. Import your component and add a condition:

```tsx
import MyProject from "@/components/projects/MyProject";

if (params.id === "my-project") return <MyProject />;
```

4. Make sure the `id` matches what you put in `FEATURED_PROJECTS` inside `config.ts`.

---

## Stack

- **Next.js 14 + TypeScript**
- **Tailwind CSS**
- **GSAP** — scroll animations
- **Three.js** — WebGL project matrix
- **Lucide React** — icons

## Project Structure

```
src/
  data/
    config.ts          ← EDIT THIS FILE
  app/
    page.tsx           ← Homepage
    projects/[id]/     ← Project detail route
  components/
    portfolio/         ← Hero, HUD, Services, Narrative
    archive/           ← Web / Mobile / Systems list pages
    projects/          ← Individual project detail components
    ui/                ← Footer + shadcn/ui primitives
```
