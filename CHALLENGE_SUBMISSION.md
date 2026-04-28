# Submission

## What I Did

- **Frontend (UI & UX)**: Implemented a clean, modern, and responsive user interface using React Router 7, Tailwind CSS, and shadcn/ui components. Added intuitive features like loading states during server operations, toast-like error messages, and a one-click "copy to clipboard" functionality to improve the overall user experience.
- **Server Communication & Error Handling**: Refactored the server actions to include strict input validation using `Zod` to ensure only valid URLs are processed. Wrapped server-side logic in `try/catch` blocks to handle unexpected failures gracefully. Additionally, implemented React Router `ErrorBoundary` components to display friendly 404 pages (for expired or non-existent short links) and 500 error pages instead of raw application crashes.
- **Persistence & Architecture**: Replaced the flawed, volatile in-memory map with a robust SQLite database using Prisma ORM. Improved the `generateShortCode` algorithm to expand the possible combinations from a mere 9 to over 56 trillion, eliminating collision risks. Finally, updated the `Dockerfile` and `docker-compose.yml` to include a persistent volume so data survives container restarts.

## What I Would Do With More Time

If I had more time, I would focus on implementing strict security measures to prevent abuse:
- **Rate Limiting**: Implement an IP-based rate limiter (e.g., max 5 requests per minute) to prevent DoS attacks or brute-force code generation.
- **Strict Protocol Validation**: Enhance the Zod validation to strictly allow only `http:` and `https:` protocols, effectively preventing XSS vectors (like `javascript:alert(1)`) or potential SSRF attempts.
- **Database Deduplication**: Add a check before generating a new short code to see if the original URL already exists in the database. If it does, return the existing short code to prevent bots from bloating the database by submitting the same URL thousands of times.

## AI Usage

- Used AI (Gemini) as an assistant to evaluate the initial state and architecture of the codebase (Turborepo + React Router).
- Relied on AI to debug and resolve specific, tricky configuration errors encountered during the Prisma integration. This included fixing `pnpm` workspace lockfile conflicts (`ERR_PNPM_OUTDATED_LOCKFILE`), navigating Prisma 6 vs 7 versioning issues, and resolving Docker multi-stage build problems (such as copying the Prisma schema into the production stage and fixing the Vite SSR externalization bug for `@prisma/client`).

## Feedback

The challenge was a great exercise in identifying structural and architectural flaws. The constraints and the freedom to prioritize specific areas made it a very realistic reflection of day-to-day engineering tasks.
