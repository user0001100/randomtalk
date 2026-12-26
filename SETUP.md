# RandomTalk Secure · separate Cloudflare Worker

This branch keeps the animated homepage, interest matching, text chat, optional relay-only voice, reports and administration. The old Worker, database and Google verification are independent. Do not merge this deployment configuration into the original site's main branch.

## 1. Create a separate deployment

Use Node.js 24 and a terminal on your own computer. In VS Code open Terminal → New Terminal.

```sh
git clone --single-branch --branch randomtalk-secure https://github.com/user0001100/randomtalk.git randomtalk-secure
cd randomtalk-secure
npm install
npm test
npx wrangler login
npx wrangler whoami
npx wrangler deploy --dry-run
```

Check the account, confirm the name in wrangler.toml is randomtalk-secure and ensure that name is unused under Workers & Pages. If taken, change only the first name in wrangler.toml to an unused name. If rate-limit namespace 8765123 is already in use, choose an unused numeric ID. Never overwrite an existing deployment.

```sh
npm run deploy
```

The printed HTTPS URL is the new site. Before setup, the website can be viewed, but matching and admin APIs are disabled. This command creates the Worker and binds its own SQLite-backed Durable Object. No D1 setup is necessary. Each later update requires a new deployment unless you configure Workers Builds for this branch and the separate Worker. Do not point the existing Worker at this branch.

Your account subdomain remains visible on workers.dev. For a different public hostname use a custom domain on this Worker, add it to the Turnstile hostname list and disable the default workers.dev route and preview URLs if appropriate. Changing an account-wide subdomain could break older links. A public GitHub branch and commit history are still public.

## 2. Enable text matching and moderation

Cloudflare dashboard → Turnstile → Add widget. Pick Managed and allow only the new site's exact hostname without https or a path. Use real production keys. Keep secrets out of GitHub, screenshots and chat.

Run each command separately inside the cloned project. Enter the value at Wrangler's private prompt. The site key is public by design. For ADMIN_TOKEN generate a unique 48-character random alphanumeric value in a password manager. The server requires at least 32 characters. Set the admin token before you enable joining.

```sh
npx wrangler secret put ADMIN_TOKEN
npx wrangler secret put TURNSTILE_SITE_KEY
npx wrangler secret put TURNSTILE_SECRET
```

Open /admin on the new URL and enter ADMIN_TOKEN to refresh stats. The login page is public. API data and settings require the token. Disable Allow new chats and save for an emergency stop, which also closes current connections. Rotate the token via the same secret command if exposed. Enable MFA for Cloudflare and GitHub. For a public launch add Cloudflare Access with MFA for both the admin page and API on a custom domain, covering all alternate hostnames. Check that authorization headers still reach the Worker.

## 3. Optional audio

Without both TURN secrets, voice matching stays offline. Review Cloudflare Realtime TURN pricing and set usage notifications before enabling. Create a TURN key in Cloudflare Realtime. Enter its key ID and the corresponding scoped TURN credential-generation API token at these prompts. Never use an account-wide API key.

```sh
npx wrangler secret put TURN_KEY_ID
npx wrangler secret put TURN_KEY_API_TOKEN
```

Verified sessions receive temporary relay credentials valid for 30 minutes, including text sessions that support optional calls. These credentials can consume bandwidth. No direct peer fallback. The connection closes after about 15 minutes without client signaling or messages, even if audio is active. Rejoin for a fresh session.

## 4. Verify before sharing

- Open /text on two devices, complete the checks, select Anyone and match. Check typing, Send, Next, Leave and keyboard stability. Reports store a reason, time and reported session ID only. Confirm a test report in /admin. Avoid personal details.
- Check /admin in a fresh browser. A wrong token should fail. Save a short announcement with the correct token. Disable matching, verify that both clients disconnect, then re-enable it.
- If enabled, test /voice with two consenting adults. Verify accept, mute, hang-up, permission denial and microphone release. Use headphones.
- Open /robots.txt and /sitemap.xml and verify the new hostname. Verify Google Search Console separately for this property.
- Monitor Worker usage, limits and reports. Tests use local fixtures. They do not certify live browser, Turnstile, WebSocket, TURN or Cloudflare configuration.

## Boundaries

The 18+ confirmation is self-declared. Blocking lasts for the current connections. Reports still need human moderation. Chat is relayed by the server without transcript storage or end-to-end text encryption. Other participants can record content. The system has a single lobby with up to 200 sockets, four per IP, and per-location HTTP rate limits. Shared networks can hit these limits. Review privacy and safety policies before public promotion.

[Turnstile](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/) · [Worker secrets](https://developers.cloudflare.com/workers/configuration/secrets/) · [Rate limits](https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/) · [TURN](https://developers.cloudflare.com/realtime/turn/generate-credentials/)
