# Portfolio inner pages (Next.js + TypeScript + SCSS)

Files:
- `PortfolioLayout.tsx`: shared navigation and footer for the three pages.
- `AboutPage.tsx`: About page component.
- `SkillsPage.tsx`: Skills page component.
- `ContactPage.tsx`: Contact page component with a mailto-based form (does not store or submit data to a server).
- `inner-pages.scss`: shared design system and responsive styling.

## Suggested App Router setup

Copy the four TSX/SCSS files into a shared components folder, for example `src/components/portfolio/`.

Create route files:

`app/about/page.tsx`
```tsx
import AboutPage from "@/components/portfolio/AboutPage";
export default function Page() { return <AboutPage />; }
```

`app/skills/page.tsx`
```tsx
import SkillsPage from "@/components/portfolio/SkillsPage";
export default function Page() { return <SkillsPage />; }
```

`app/contact/page.tsx`
```tsx
import ContactPage from "@/components/portfolio/ContactPage";
export default function Page() { return <ContactPage />; }
```

Update all placeholders before publishing:
- `YOUR_EMAIL@example.com`
- `YOUR_LINKEDIN_URL`
- `YOUR_GITHUB_URL`

The current links assume `/works` is the Projects route. Change it to `/projects` if that is your route. If your app uses `app/[locale]/...` with `next-intl`, place the route files under the locale segment and use your project's existing locale-aware link pattern.

Install Sass if needed: `npm install sass`.
