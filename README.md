# Sujal Srivastava — Portfolio

Portfolio website for Sujal Srivastava, an applied AI engineer building agentic systems and reliable AI across MLOps, LLMOps, AIOps, cloud LLMs, inference, and data engineering.

## Features

- Project infrastructure panels and a searchable project gallery
- Hashnode, GitHub, LeetCode, and YouTube activity galleries
- Research and credential previews
- Private bookmarks and a public resource gallery, backed by MongoDB
- An automatically refreshed activity map for public GitHub, LeetCode, Hashnode, and YouTube activity; announcements, visitor analytics, and an owner studio
- Cal.com booking popup, AI mascot chat, theme selection, and dark ocean theme
- A local-only headless Chromium viewer for real GitHub, Hashnode, LinkedIn, LeetCode, and YouTube pages during development

## Stack

Next.js 16, React 19, TypeScript, Tailwind CSS, Framer Motion, GSAP, Playwright, MongoDB, and Vercel.

## Local development

```bash
npm ci
npx playwright install chromium
cp .env.example .env.local
npm run dev
```

Run a production build with `npm run build`. The profile viewer is available only in local development; production API requests are disabled. Node.js 26 is selected with `engines.node` in `package.json`.

## Vercel deployment

Import `beingsage/Portfolio` into Vercel with the repository root as the project root. Vercel detects Next.js and uses the package's Node.js 26 engine setting. Add a hosted `MONGODB_URI` and a fresh `PORTFOLIO_OWNER_KEY` to enable the owner studio, bookmarks, activity map, and visitor analytics. Add `OPENAI_API_KEY` to enable live mascot replies.

See [STUDIO.md](STUDIO.md) for environment variables and deployment details.

## Repository

[github.com/beingsage/Portfolio](https://github.com/beingsage/Portfolio)
