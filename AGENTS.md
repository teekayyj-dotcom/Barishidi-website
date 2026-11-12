<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Website Reverse-Engineer Template

## What This Is
A reusable template for reverse-engineering any website into a clean, modern Next.js codebase using AI coding agents. The Next.js + shadcn/ui + Tailwind v4 base is pre-scaffolded — just run `/clone-website <url1> [<url2> ...]`.

## Tech Stack
- **Framework:** Next.js 16 (App Router, React 19, TypeScript strict)
- **UI:** shadcn/ui (Radix primitives, Tailwind CSS v4, `cn()` utility)
- **Icons:** Lucide React (default — will be replaced/supplemented by extracted SVGs)
- **Styling:** Tailwind CSS v4 with oklch design tokens
- **Deployment:** Vercel

## Commands
- `npm run dev` — Start dev server
- `npm run build` — Production build
- `npm run lint` — ESLint check
- `npm run typecheck` — TypeScript check
- `npm run check` — Run lint + typecheck + build

## Git & Commit Rules
- **Tự động Commit ngay sau mỗi thay đổi:** Ngay sau khi hoàn thành bất kỳ lượt chỉnh sửa, thêm tính năng, sửa lỗi hoặc dọn dẹp nào, Agent BẮT BUỘC phải thực hiện commit ngay lập tức, không để dồn thay đổi hoặc để trạng thái uncommitted.
- **Quy chuẩn Commit Message bằng tiếng Anh (Conventional Commits in English):** BẮT BUỘC viết commit message hoàn toàn bằng tiếng Anh, mô tả cụ thể, rõ ràng phần việc đã làm, sử dụng đúng tiền tố:
  - `feat: <detailed description in English>` — When adding a new feature, page, component, or API integration.
  - `fix: <detailed description in English>` — When fixing bugs, visual glitches, broken navigation, or API errors.
  - `style: <detailed description in English>` — When adjusting styles, CSS, mobile/desktop responsiveness, typography, or spacing.
  - `refactor: <detailed description in English>` — When restructuring or optimizing code without changing behavior.
  - `perf: <detailed description in English>` — When optimizing performance (image optimization, lazy loading, caching).
  - `chore: <detailed description in English>` — When cleaning unused files, updating project configs, or dependencies.
  - `docs: <detailed description in English>` — When updating documentation or agent instruction files.
  - `test: <detailed description in English>` — When adding or updating tests.
- **Kiểm tra trước khi commit:** Luôn chạy `npm run typecheck` trước khi commit để đảm bảo TypeScript không có lỗi.

## Code Style
- TypeScript strict mode, no `any`
- Named exports, PascalCase components, camelCase utils
- Tailwind utility classes, no inline styles
- 2-space indentation
- Responsive: mobile-first

## Design Principles
- **Pixel-perfect emulation** — match the target's spacing, colors, typography exactly
- **Brand Palette:** Midnight Navy (`#101826`), Luxury Charcoal (`#171717`), Warm Cream (`#fffaf2`), Sand/Beige Border (`#D8D2C8`), Taupe Muted (`#6F6A64`), Antique Gold Accent (`#9B7A3D`).
- **Typography:** Heading Serif (`Playfair Display`), Body Sans (`DM Sans`). Mobile typography auto +2px (root 18px).
- **Haute Couture Form:** Border radius mặc định `0rem` (sắc sảo, không dùng bo tròn lớn `rounded-xl`/`rounded-2xl`).
- **Chi tiết thiết kế từng Component:** Đọc kỹ tại `@docs/barishidi-component-guidelines.md`.
- **Real content** — use actual text and assets from the target site, not placeholders
- **Beauty-first** — every pixel matters

## Project Structure
```
src/
  app/              # Next.js routes
  components/       # React components
    ui/             # shadcn/ui primitives
    icons.tsx       # Extracted SVG icons as React components
  lib/
    utils.ts        # cn() utility (shadcn)
  types/            # TypeScript interfaces
  hooks/            # Custom React hooks
public/
  images/           # Downloaded images from target site
  videos/           # Downloaded videos from target site
  seo/              # Favicons, OG images, webmanifest
docs/
  research/         # Inspection output (design tokens, components, layout)
  design-references/ # Screenshots and visual references
scripts/            # Asset download scripts
```

## MOST IMPORTANT NOTES
- When launching Claude Code agent teams, ALWAYS have each teammate work in their own worktree branch and merge everyone's work at the end, resolving any merge conflicts smartly since you are basically serving the orchestrator role and have full context to our goals, work given, work achieved, and desired outcomes.
- After editing `AGENTS.md`, run `bash scripts/sync-agent-rules.sh` to regenerate platform-specific instruction files.
- After editing `.claude/skills/clone-website/SKILL.md`, run `node scripts/sync-skills.mjs` to regenerate the skill for all platforms.

@docs/research/INSPECTION_GUIDE.md
@docs/barishidi-component-guidelines.md

# Project Constitution

This project uses the following technology stack and architecture constraints:

## Backend
- **Core CMS:** WordPress
- **E-commerce:** WooCommerce for managing products and orders
- **API Layer:** WPGraphQL plugin (to avoid overfetching)
- **Security & Connectivity:** WP CORS plugin (to grant permission for the frontend to call the API)

## Frontend
- **Framework:** Next.js (using Static HTML Export (SSG) feature to generate static files)
- **Styling:** Tailwind CSS (configured with color palette)
- **Motion & Animation:** GSAP, for complex object animations while remaining smooth

## Infrastructure & Architecture
- **Environment:** Hostinger Shared Hosting
- **Architecture:** Static Deployment. The frontend code after build (`out` or `dist`) will be uploaded directly to the `public_html` directory
- **Database:** MySQL (included by default with the hosting to run WordPress)

## Important Notes & Constraints
- **.htaccess Routing:** The `.htaccess` file must be created and configured in the `public_html` directory to route all incoming requests to `index.html`. If forgotten, React/Next.js routes will return 404 on page refresh.
- **Base Path Configuration:** Before running the build, ensure the static asset path is configured correctly in Next.js (or Vite) (such as `base: "./"`) to avoid white screens caused by the browser not finding CSS/JS files.
- **Image Optimization (Backend):** A mechanism must be set up to automatically convert images to WebP format in WordPress before returning them through the API.
- **Environment Variables:** When fetching data from the WordPress API, NEVER hardcode API URLs directly into component files. Use environment variables.
- **Frontend Optimization:** Always implement image display optimization (Lazy loading & skeleton loaders).
- **Shopping Cart State:** Because the frontend and backend are separated, WordPress will NOT automatically remember the user's shopping cart session using cookies. The shopping cart MUST be managed on the React side (e.g., using React Context) and stored in the browser's `localStorage`. Upon checkout, React will gather the data, package it into a JSON object, and `POST` it to the WooCommerce API to create the order.
