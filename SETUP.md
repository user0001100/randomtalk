# RandomTalk MVP
Cloudflare Workers + static assets + Durable Objects. Node.js required.
1. npm install
2. npx wrangler login
3. npx wrangler secret put ADMIN_TOKEN (use a long random token, never commit it)
4. npm run deploy
5. Open the deployed URL and /admin.html. Test matching with two browser windows.
For local development use a gitignored .dev.vars file with ADMIN_TOKEN and npm run dev.
GitHub integration can be configured in Cloudflare Workers Builds.
This is an untested learning MVP, not production-ready. Visits count requests, not unique people. Chat messages are not archived. Reports store session ID and reason only, capped at 100. Announcement is stored but not yet displayed. Age confirmation is self-attested. Before public launch add stronger age assurance, abuse prevention, rate limits at the edge, report retention expiry, blocking, moderation workflows, security tests and privacy/terms pages. No raw IP tracking or private-message surveillance.