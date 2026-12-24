# Sujal’s portfolio studio

This repository contains the Next.js portfolio. Run the commands below from the repository root.

## Use the site

- Open the portfolio terminal, run `studio --key`, and enter the value of `PORTFOLIO_OWNER_KEY` from the local environment. The terminal is the only entry point to the studio. Sessions last eight hours. Use **Sign out** to revoke the current session.
- **Website content** edits the public profile, navigation links, projects, work history, skills, education, research, credentials, resume proofs, metadata, section copy and media references. Expand a group or entry to edit its fields, add/remove list entries, then save. Changes are stored in the `portfolio-content` MongoDB collection and appear on the next page load.
- Upload photos, videos and PDFs from **Website content** (JPEG, PNG, WebP, GIF, AVIF, MP4, WebM or PDF; up to 12 MiB each). The binary files are stored in MongoDB in the `portfolio-media` collection. Copy the generated `/api/media/<id>` URL into the matching field, such as a hero slideshow entry or resume proof URL. Uploaded media is served publicly when used by the portfolio, so only upload files intended for public display.
- **Bookmarks** saves items privately by default. Add a link, video URL, note, script, image, diagram or file. The maximum upload is 4 MiB per item. PNG, JPEG, GIF and WebP support inline preview. Other formats download as attachments. YouTube links are recognized automatically. Use **Publish** to show an item in the resource gallery and **Make private** to withdraw it. A visitor may retain a file they already downloaded.
- The homepage activity map combines public GitHub contributions, LeetCode submissions, Hashnode posts, and YouTube uploads. It refreshes automatically every 30 minutes. **My map** in the owner studio remains a manual 26-week log: select a day, describe the work, set hours logged and planned capacity, then publish. Focus notes and both hour values are public. All days use India time. The Working badge follows Monday to Friday from 09:00 until 18:00, independent of log entries and holidays.
- **Visitors** shows the last 30 days of page views, including repeat visits. It excludes recognized bots and signed-in owner visits. The report uses browser-reported details and, on Vercel, a country code when available. It stores neither raw IP addresses nor persistent visitor IDs. It honors Do Not Track and Global Privacy Control. Visitors can opt out of future reports under **Visitor privacy** in the footer.
- **Announcement** publishes one current message. A visitor can reopen it using the cat at the bottom left. The meeting links use the Cal.com URL in `src/lib/site.ts`.

## Local development and deployment

Install dependencies with `npm ci` if needed. Run `npm run dev`. For a production build, use `npm run build` followed by `npm start`. Run checks with `npm test`, `npm run lint` and `npm run typecheck`.

For local development, create `.env.local` from `.env.example`. For production, use a hosted MongoDB deployment that Vercel can reach; a local MongoDB address is not reachable from Vercel.

### Vercel

Import this GitHub repository in Vercel and keep the repository root as the project root. Vercel detects Next.js automatically; `engines.node` in `package.json` selects Node.js 26.x. Use `npm ci` to install dependencies and `npm run build` as the production build command.

Set environment variables in the Vercel project settings for each environment you use, then redeploy:

- Required for owner studio, bookmarks, activity logs, and visitor analytics: `MONGODB_URI` and a fresh `PORTFOLIO_OWNER_KEY` of at least 32 characters.
- Add `OPENAI_API_KEY` to enable live mascot chat replies. `OPENAI_MODEL` is optional.
- Add `NEXT_PUBLIC_SITE_URL` with the production domain for canonical metadata.
- `NEXT_PUBLIC_FORMSPREE_ID`, `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, and `PROJECT_HEALTH_URLS` are optional integrations.

Keep database credentials, the owner key, and the AI key server-side. `.env.local` is ignored by Git.

| Variable | Purpose |
| --- | --- |
| `MONGODB_URI` | A MongoDB connection string reachable from the server. Include the database name and a user with read/write and index creation permissions in that database. |
| `MONGODB_DB` | Optional override for the database name in the URI. |
| `PORTFOLIO_OWNER_KEY` | A random secret of at least 32 characters. Generate a fresh one with `openssl rand -hex 32`. Rotating it invalidates all owner sessions. |
| `OPENAI_API_KEY` | Optional server-side key for mascot chat. |
| `PROJECT_HEALTH_URLS` | Optional JSON map from GitHub repository names to HTTPS health endpoints. |

Use a deployment-specific owner key and MongoDB URI on your host. Keep these values out of browser bundles and version control. Serve the site over HTTPS and preserve the request host when using a reverse proxy. The local database is independent of any hosted database.

## Project monitoring

OneAI, Kendra and Codex stay pinned. The searchable gallery follows the public GitHub profile and uses a six-repository snapshot if GitHub is unavailable. Infrastructure panels use labeled templates until endpoints are configured. Replace the example URLs below with deployment health endpoints that accept HTTP GET.

```dotenv
PROJECT_HEALTH_URLS='{"one_ai":"https://example.org/oneai/health","NEURO_RAG":"https://example.org/kendra/health","AI-PRATICE":"https://example.org/codex/health"}'
```

The same mapping supports gallery repositories. Endpoint keys are case insensitive. While projects are visible, the server checks configured endpoints at most once per minute per instance. It reports HTTP status and response time, treats 2xx as healthy and times out after four seconds. Redirects are not followed. No historical uptime is inferred from a single response.
