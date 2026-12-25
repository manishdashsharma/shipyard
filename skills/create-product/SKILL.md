---
name: create-product
description: Build a whole product as one monorepo from a plain-language description — Express server, API docs, React client, Expo mobile app, Next.js marketing site, product docs, session logs, Docker deployment, nginx gateway and GitHub Actions — then create the GitHub repo and push. Uses express-backend for the server and atelier for design. Use when the user wants to start a new product, app, SaaS or full-stack project, says "setup karo pura project", or wants to add a missing part (client, app, marketing, deployment) to a repo with this layout.
argument-hint: "<what the product does> [name] [mongodb|postgres] [with mobile app]"
---

# Create Product

The user says **what** they are building. This skill decides the layout and drives the work. Never invent product scope.

```
<slug>/
  server/     Express 5 API                     → express-backend:create-backend
  api/        one Markdown file per module      → express-backend:api-docs
  client/     React 19, Vite, Tailwind 4        ┐
  app/        Expo, NativeWind, Reanimated      ├ templates here + atelier for design
  marketing/  Next.js 16, Tailwind 4            ┘
  docs/       spec.md, design.md, decisions.md, setup.md, banner-prompt.md
  deploy/     compose file and env template per environment, bootstrap.sh, backup/, DEPLOY.md
  gateway/    nginx sites, TLS scripts
  sessions/   daily logs, gitignored            → express-backend:session-log
  scripts/    build-icons.mjs
  .github/workflows/deploy.yml
  CLAUDE.md · README.md
```

Paths below are relative to this skill's folder. Project rules in an existing `CLAUDE.md` win over this skill.

## Phase 0 — Check

1. The `express-backend` and `atelier` plugins install with this one. If their skills are missing, stop and give the user these commands, then `/reload-plugins`:
   ```
   /plugin install express-backend@shipyard
   /plugin install atelier@shipyard
   ```
2. **Repo already has this layout?** Add only the missing apps: pass just those to `--apps`. The scaffold never overwrites a file. Then update the layout tables in the root `CLAUDE.md` and `README.md`, and check `deploy/` and `gateway/` by hand, because files that exist are skipped.
3. Otherwise the target must be a new or empty folder.

## Phase 1 — One plan, one approval

Ask only what changes the plan and cannot be inferred. Then write this and **wait for a clear yes**:

```
Name: <display name> · slug: <kebab-case> · domain: <domain or "later">
Apps: server, client, marketing[, app]
Environments: production[, staging]
Database: MongoDB | PostgreSQL, and why

Users and problem: <two lines>
v1 in: … · v1 out: …

Entities | Fields | Scope | Indexes
Endpoints (GET/POST only) | Roles | Input | Returns
Screens: client … · app …
Look: accent, mood, one reference if the user has one
GitHub: <owner>/<slug>, private
Questions: <only blocking ones>
```

- **Name.** If the user has none, offer three short, pronounceable names with a slug each. Check the slug is free with `gh repo view <owner>/<slug>`.
- **Staging** when a team works on it or real users depend on it. Otherwise production only; it can be added later.
- **Mobile app** only when the user asks for one or the product clearly lives on a phone.
- This plan includes the contract that `create-backend` asks approval for. Do not ask a second time.

## Phase 2 — Scaffold

```bash
node scripts/scaffold.mjs --dir <path> --name "<Name>" --slug <slug> \
  --description "<one sentence>" --domain <domain> --owner <github-user> \
  --db mongodb|postgres --apps server,client,app,marketing [--staging]
```

Get the owner from `gh api user --jq .login`. Without a domain the files use `<slug>.example`; say so at the end. `git init -b main` in the project root.

Fill every `FILL:` in `docs/`, `CLAUDE.md` and `README.md` from the approved plan. Come back to the README and the banner prompt after Phase 4, when the features and the look are real.

**README is text only.** It is for people, not developers: no code blocks, commands, environment variables or stack lists. Everyday words, only features that exist. Commands go in `docs/setup.md` and `deploy/DEPLOY.md`.

**Banner.** The README already points at `docs/banner.png`. You do not make the image; you write the prompt and the user generates it. In `docs/banner-prompt.md` write one paragraph that works in any image generator:
- the product name and one tagline of at most eight words, spelled out in quotes, as the only text in the image
- one concrete scene or object that says what the product does, not a generic dashboard or a glowing brain
- the real palette as hex values from `docs/design.md`, the background, the mood and the lettering style
- a wide 2:1 composition, name and tagline large enough to read at half size, empty margins on all sides
- under Avoid: extra or misspelled text, other brands' logos, fake numbers or reviews, watermarks

## Phase 3 — Server

Run `express-backend:create-backend` with `server/` as the project folder and the approved plan as its contract. Then apply [reference/server-wiring.md](reference/server-wiring.md): one root `api/` folder, and mobile refresh tokens when `app/` exists.

## Phase 4 — Client, app, marketing

Server first, so the frontends are built on a real contract. The templates already have auth, routing, data layer, icons and UI primitives. Build the planned screens on top.

**Design first.** Set the accent and wash in all token files listed in `docs/design.md`, together. Check contrast.

**Client and app**
- One folder per feature: `features/<name>/api/` with TanStack Query hooks, `features/<name>/components/` with its UI. Routes and screens only compose.
- Server state only in TanStack Query. Zustand for client state.
- Reuse `components/ui/`. The same Solar icon names in both apps, through `SolarIcon`. New icon: add its name in `scripts/build-icons.mjs`, run it.
- Follow the motion table in `docs/design.md`: springy press, rolling numbers, one shake on error, staggered first rows, skeletons. Honour Reduce Motion.
- Replace the placeholder Home. Keep Account.
- `atelier:emil-design-eng` and `atelier:animate` for interaction; for the app also `atelier:mobile-native`, `atelier:animate-expo` and `atelier:gestures`.

**Marketing**
- Run `atelier:website-build` inside `marketing/`. It has its own design approval; keep it, because the look is the user's call.
- Keep `lib/site.js`, metadata, `robots.js`, `sitemap.js` and the structured data. Add a social image once there is a design.
- Set `appLive: true` only when the app is deployed.

## Phase 5 — Deployment

`deploy/`, `gateway/` and the workflow come ready from the scaffold. Add any new environment variable to `server/.env.example` **and** every `deploy/.env.*.example`. If the product has scheduled jobs, follow `reference/scheduler.md`. Any new external origin the client calls goes in the CSP in `client/nginx.conf`. The workflow does nothing until the repo variable `DEPLOY_ENABLED` is `true`.

Building the product ends here: never touch a real server, DNS or a cloud account on your own.

**When the user asks to deploy,** follow `deploy/DEPLOY.md` in order, one step at a time:
1. Find out what exists: a VPS with Docker, the domain, a database, a Vercel account, and whether an nginx gateway already owns ports 80 and 443.
2. Do what can be done from here, such as repo secrets and variables with `gh secret set` and `gh variable set`. Name each change and get a yes before anything that touches a server, DNS or a paid account. Give exact values for what only the user can do.
3. The user enters secrets themselves. Never ask for them in chat or print them.
4. Set `DEPLOY_ENABLED` last, run the workflow, watch it with `gh run watch`, then run the Verify section and report what answered.
5. Do not call it done before a backup has been written, copied off the VPS and restored once.
6. Tick the checklist in `DEPLOY.md` as steps finish.

## Phase 6 — Verify

Run independent checks in parallel and report real results:

1. `README.md` has no code blocks, and every link except `docs/banner.png` resolves.
2. `grep -rnE "FILL:|__[A-Z_]+__" . --exclude-dir=node_modules --exclude-dir=.next` → nothing.
3. `client/`: `npm run lint`, `npm run build`.
4. `marketing/`: `npm run lint`, `npm run build`.
5. `app/`: `npm run lint`, `npx expo install --check`, `npx expo export --platform ios --platform android --output-dir <temp folder>`.
6. `server/`: the checks in `create-backend` Phase 6.
7. With server and client running: sign up, reload and stay signed in, use one feature, sign out.
8. If Docker runs: `docker build` for `server/` and `client/`, and `docker compose --env-file <filled env> -f deploy/docker-compose.prod.yml config`.

Name every check you could not run.

## Phase 7 — Git and GitHub

1. `git status`: no `.env`, `.mcp.json`, `sessions/*.md` or `node_modules` staged. Look for secrets in the staged diff.
2. Commit with a conventional message.
3. If the approved plan named the GitHub repo: `gh repo create <owner>/<slug> --private --source . --remote origin --push`. Public only when the user said public. If `gh` is not signed in, ask the user to run `gh auth login`.

## Phase 8 — Hand over

Write `sessions/<today>.md` with `express-backend:session-log`. Then tell the user, briefly: the repo link, how to run each app, which env values to fill, what was verified and what was not. Then print the full banner prompt, ready to copy, and ask them to save the image as `docs/banner.png`; until then the README shows only its alt text. Finish by offering to go through deployment together.

## Rules

- No comments in code. No `console.log`. GET and POST only. Soft delete only.
- No features, libraries or abstractions nobody asked for.
- Never commit secrets. Never invent users, numbers, reviews or logos.
- A feature is done when the server, `api/<module>.md`, the client and, if present, the app agree.
