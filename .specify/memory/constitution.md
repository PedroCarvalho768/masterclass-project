# AI-WEBSITE Constitution

## Core Principles

### I. Static-First Architecture
All projects default to static site generation (SSG) for maximum performance and free hosting. Dynamic features only when genuinely required - prefer client-side hydration over server-side rendering unless SEO or performance demands it.

### II. Modern Stack Baseline
Every new project uses the current stable stack:
- **Runtime**: Bun (fastest package manager, built-in test runner)
- **Framework**: Next.js App Router with React 19
- **Styling**: Tailwind CSS 4 (utility-first, responsive by default)
- **Language**: TypeScript (strict mode when possible)
- **Hosting**: Vercel (free tier, auto-deploy from Git)

### III. Minimal Viable Project
Start with the smallest working version. Add complexity only when requirements demand it:
- No unnecessary dependencies
- No premature abstractions
- Build incrementally based on actual needs, not predicted future needs

### IV. Accessibility by Default
Every public-facing project must meet WCAG 2.2 AA standards:
- Semantic HTML structure
- Skip navigation links
- Proper heading hierarchy
- Color contrast ratios ≥ 4.5:1
- Keyboard navigable interactive elements

### V. Performance Budgets
Static sites must meet:
- First Contentful Paint < 1.5s
- Largest Contentful Paint < 2.5s
- Total bundle size < 200KB gzipped (initial load)
- Lighthouse score ≥ 90 in all categories

## Technical Standards

### Stack Components
| Layer | Technology | Rationale |
|-------|------------|-----------|
| Runtime | Bun | Fastest package manager, built-in tooling |
| Framework | Next.js 16+ | SSG, image optimization, easy deploy |
| Styling | Tailwind CSS 4 | Utility-first, no CSS conflicts |
| Language | TypeScript | Type safety, better DX |
| Font Loading | next/font | Zero layout shift |

### Project Structure
```
frontend/
├── src/
│   ├── app/           # Next.js App Router
│   │   ├── page.tsx   # Main page
│   │   ├── layout.tsx # Root layout
│   │   └── globals.css # Global styles + Tailwind
│   └── components/    # Reusable components (if needed)
├── public/            # Static assets
├── package.json
├── next.config.ts
└── tsconfig.json
```

### Quality Gates (Moderate)
1. **Build**: `bun run build` must pass (validates TypeScript + Next.js)
2. **Lint**: `bun run lint` must pass (ESLint)
3. **TypeScript**: Strict mode enabled, no `any` types without justification
4. **Accessibility**: Pass axe-core automated checks

*Note: Testing is optional for static sites. Add Vitest/Playwright only when project complexity warrants it.*

## Development Workflow

### Starting a New Project
```bash
cd frontend
bun create next-app . --typescript --tailwind --eslint --app --src-dir --no-import-alias
```

### Development Cycle
1. Create feature branch from `main`
2. Run `bun run dev` for local development
3. Verify build passes: `bun run build`
4. Verify lint passes: `bun run lint`
5. Push to remote → Vercel auto-deploys

### Deployment to Vercel (Free)
1. Push codebase to GitHub
2. Import project in Vercel dashboard
3. Framework detected automatically (Next.js)
4. Build command: `bun run build`
5. Output directory: `.next` or `standalone` (auto-detected)
6. Free tier includes: SSL, custom domains, edge network

## Naming Conventions

### Files & Components
- Pages: `kebab-case.tsx` (e.g., `about-page.tsx`)
- Components: `PascalCase.tsx` (e.g., `HeroSection.tsx`)
- Utilities: `camelCase.ts` (e.g., `formatDate.ts`)
- Constants: `UPPER_SNAKE_CASE.ts` (e.g., `API_ENDPOINTS.ts`)

### Git Branches
- Feature: `feature/short-description`
- Bugfix: `fix/short-description`
- Hotfix: `hotfix/short-description`

### Commits
Format: `<type>(<scope>): <description>`
- `feat(hero): add animated gradient background`
- `fix(nav): correct mobile menu z-index`
- `docs(readme): update deployment instructions`

## Accessibility Requirements

### Minimum Compliance (WCAG 2.2 AA)
- [ ] Skip to main content link
- [ ] Proper landmarks (header, main, footer, nav)
- [ ] Headings in logical order (h1 → h2 → h3)
- [ ] Interactive elements keyboard accessible
- [ ] Focus indicators visible
- [ ] Color contrast ≥ 4.5:1 for text
- [ ] Images have alt text (or alt="" for decorative)
- [ ] Form labels associated with inputs
- [ ] Error messages announced to screen readers
- [ ] Touch targets ≥ 44x44px on mobile

### Testing Tools
- Browser DevTools Accessibility Inspector
- axe DevTools extension
- Wave evaluation tool

## Performance Guidelines

### Optimization Checklist
- [ ] Use `next/image` for all images
- [ ] Specify image dimensions (width/height)
- [ ] Use appropriate image formats (WebP, AVIF)
- [ ] Lazy load below-fold images
- [ ] Use `next/font` for web fonts
- [ ] Preconnect to external font domains
- [ ] Inline critical CSS (automatic with Next.js)
- [ ] Defer non-critical JavaScript
- [ ] Use static generation where possible
- [ ] Enable gzip/brotli compression (Vercel default)

### Bundle Size Limits
| Type | Limit |
|------|-------|
| Initial JS | < 200KB gzipped |
| Initial CSS | < 50KB gzipped |
| Images | Optimize to WebP/AVIF |
| Third-party | < 50KB gzipped |

## Governance

### Constitution Precedence
This constitution supersedes all other development practices. Any deviation must be documented and justified in the PR description.

### Amendment Process
1. Propose change in PR with rationale
2. Document current behavior vs. new behavior
3. Update constitution after merge
4. Announce changes to team

### Exceptions
- Emergency hotfixes may bypass quality gates with post-fix documentation
- Specific projects may opt-out of rules with written justification stored in project README

---

**Version**: 1.0.0 | **Ratified**: 2026-04-01 | **Last Amended**: 2026-04-01
