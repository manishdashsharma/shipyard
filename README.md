<div align="center">

<img src="docs/banner.png" alt="Shipyard: a ship being assembled from a server, web app, mobile app, storefront and notebook" width="100%" />

# Shipyard

**One prompt. The whole product.**
Server, web app, mobile app, website, docs and deployment, in one repo that is ready to push.

[![Version](https://img.shields.io/badge/version-1.2.0-0054b8)](.claude-plugin/plugin.json)
[![Claude Code](https://img.shields.io/badge/Claude%20Code-plugin-111412)](https://code.claude.com/docs/en/plugins)
[![License](https://img.shields.io/badge/license-MIT-626966)](LICENSE)

[Install](#install) · [What you get](#what-you-get) · [How it works](#how-it-works) · [The opinions](#the-opinions)

</div>

---

Every product I build has the same shape: a server, a client, sometimes an app, a marketing site, docs, session logs and a deploy folder. Shipyard is that shape as a Claude Code skill.

## Install

```
/plugin marketplace add manishdashsharma/shipyard
/plugin install shipyard@shipyard
```

That also installs the two plugins it builds with:

| Plugin | What it brings |
|---|---|
| [`express-backend`](https://github.com/manishdashsharma/express-backend-skills) | Express 5 backends with MongoDB or PostgreSQL, Redis, auth, API docs, review |
| [`atelier`](https://github.com/manishdashsharma/atelier) | Design, motion, 3D and mobile skills, for sites that do not look AI-made |

Then ask:

> *"Create a product for clinics to manage appointments, with a mobile app, on Postgres."*

Or call it directly: `/shipyard:create-product`.

**Already have `express-backend` or `atelier` from their own marketplaces?** Uninstall those copies first, or their skills show up twice.

## What you get

```
your-product/
  server/       Express 5 API, auth with rotating refresh tokens
  api/          one Markdown file per backend module
  client/       React 19, Vite, Tailwind 4, TanStack Query
  app/          Expo, NativeWind, Reanimated (when you want mobile)
  marketing/    Next.js 16, SEO wired in
  docs/         product spec, design language, decisions, setup guide, banner prompt
  deploy/       compose files, VPS setup, backups, runbook; staging if you want it
  gateway/      nginx and TLS scripts
  sessions/     daily work logs, local only
  .github/      build, push to GHCR, deploy over SSH
  CLAUDE.md     the rules every later session follows
```

The web and mobile apps start as one family: the same colour tokens, the same [Solar](https://icon-sets.iconify.design/solar/) icons, the same component names and the same motion. Buttons spring, numbers roll, errors shake once, and Reduce Motion is respected.

## How it works

1. **Plan.** Name, scope, entities, endpoints, screens. Nothing is created until you say yes.
2. **Scaffold.** A script writes the tested templates, so the base is the same every time.
3. **Server.** `express-backend` builds the API from the approved contract.
4. **Client, app, marketing.** Built on the real API, designed with `atelier`.
5. **Verify.** Lint, builds and a real sign-up, with honest results.
6. **Push.** A private GitHub repo, unless you ask for public.
7. **Banner.** You get a ready prompt for any image generator. Save the result as `docs/banner.png` and the README picks it up.
8. **Deploy.** Say "deploy it" and Claude walks you through the runbook, asking before it touches anything real.

Run it in a repo that already has this layout to add a missing part, such as the mobile app. It never overwrites a file.

## Needs

Node.js 22.18+, Docker for local databases, and the [GitHub CLI](https://cli.github.com) signed in if you want it to create the repo. Deployment assumes one Linux VPS for the server and client, and Vercel for the website.

## The opinions

- Server state lives in TanStack Query. Zustand holds client state only.
- Features own their API hooks and components. Routes only compose.
- `GET` and `POST` only. Soft delete everywhere.
- One icon set, one accent, tokens instead of hex values.
- No code comments. No features nobody asked for.

Disagree with one? Put your rule in the project's `CLAUDE.md`. Project rules win.

## Built by

**Manish Dash Sharma**, Senior Software Engineer, GenAI & Full-Stack Developer.

[Website](https://www.manishdashsharma.com/) · [GitHub](https://github.com/manishdashsharma)

## Credits

[Solar icons](https://icon-sets.iconify.design/solar/) by 480 Design, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), converted from SVG to JSON. Generated projects carry this credit in `THIRD_PARTY_NOTICES.md`.

## License

[MIT](LICENSE) © [Manish Dash Sharma](https://www.manishdashsharma.com/).
