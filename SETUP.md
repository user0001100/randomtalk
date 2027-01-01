# RandomTalk · existing Cloudflare Worker

This version is for the existing randomtalk Worker. Keep its name, CHAT binding, Chat class, lobby ID and migration tag v1. Keep the Google verification file. No second Worker or database is required. Rollout can disconnect existing sockets. Existing counts and settings are reused. Old reports are included in the seven-day cleanup.

## 1. Prepare the existing deployment

Open Cloudflare → Workers & Pages → randomtalk → Settings → Variables and Secrets. Use Secret for all values below, including the public site key so it persists across deployments. Save values in a password manager. Never put secrets in GitHub, chat, logs or screenshots. Check that the production build tracks main. Make sure rate limit namespace 8765123 is unused by other Workers on this account.

If deploying manually, use Node.js 24 with the existing repository checked out on main. Check the account and preview the deployment before publishing.

```sh
npm install
npm test
npx wrangler login
npx wrangler whoami
npx wrangler deploy --dry-run
npm run deploy
```

A GitHub Actions workflow also runs `npm test` on pushes to main and pull requests. If automatic Cloudflare deployment is active, check Workers & Pages → randomtalk → Deployments after a commit. GitHub test success and Cloudflare deployment success are separate checks. Chat is disabled until both Turnstile keys are set. The admin API is disabled without a token of at least 32 characters. The public website still loads.

## 2. Enable text matching and moderation

Cloudflare dashboard → Turnstile → Add widget. Pick Managed and allow only randomtalk.bharat-y.workers.dev without https or a path. Use real production keys. Keep secrets out of GitHub, screenshots and chat.

Use the dashboard above or run each command separately inside the existing project. Enter the value at Wrangler's private prompt. The site key is public by design. For ADMIN_TOKEN generate a unique 48-character random alphanumeric value in a password manager. The server requires at least 32 characters. Set the admin token before you enable joining.

```sh
npx wrangler secret put ADMIN_TOKEN
npx wrangler secret put TURNSTILE_SITE_KEY
npx wrangler secret put TURNSTILE_SECRET
```

Open /admin on the live URL and enter ADMIN_TOKEN to refresh stats. The login page is public. API data and settings require the token. Disable Allow new chats and save for an emergency stop, which also closes current connections. Rotate the token via the same secret command if exposed. Enable MFA for Cloudflare and GitHub. For a public launch add Cloudflare Access with MFA for both the admin page and API on a custom domain, covering all alternate hostnames. Check that authorization headers still reach the Worker.

### Authenticator app for the admin API

To enable the additional factor, generate a unique 32-character Base32 secret locally. In a private terminal use the command below and do not share its output. In an authenticator app choose manual entry, time based, SHA-1, 6 digits and 30 seconds. Save the same seed as ADMIN_TOTP_SECRET in Cloudflare. The six-digit code goes only into the admin form, never into the Worker settings. A new code is needed for every refresh and save. Wait for the next code after using one. Keep a recovery copy securely outside the repository. To rotate, replace the seed in both places. Without this optional seed admin access uses only the long token.

```sh
python -c "import secrets,base64; print(base64.b32encode(secrets.token_bytes(20)).decode())"
```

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
- Open /robots.txt and /sitemap.xml and verify the live hostname. The sitemap is generated from the topic catalogue and includes the 200 topic pages, category pages and conversation-games page. Your existing Google verification file stays in public/.
- Open /chat, /chat/india, /chat/languages/hindi and /chat/questions. Check their breadcrumb navigation, canonical URLs, copy-question controls and mobile layout.
- The topic catalogue contains 200 distinct topics across ten categories, with three original prompts per topic (600 prompts total). Topic pages are conversation resources; they do not create country or language-specific matching queues.
- Monitor Worker usage, limits and reports. Tests use local fixtures. They do not certify live browser, Turnstile, WebSocket, TURN or Cloudflare configuration.

## Boundaries

The 18+ confirmation is self-declared. Blocking lasts for the current connections. Reports still need human moderation. Chat is relayed by the server without transcript storage or end-to-end text encryption. Other participants can record content. The system has a single lobby with up to 200 sockets, four per IP, and per-location HTTP rate limits. Shared networks can hit these limits. Review privacy and safety policies before public promotion.

[Turnstile](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/) · [Worker secrets](https://developers.cloudflare.com/workers/configuration/secrets/) · [Rate limits](https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/) · [TURN](https://developers.cloudflare.com/realtime/turn/generate-credentials/)
