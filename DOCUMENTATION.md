# SecureList — Project Documentation

## Why this project exists

I came across a GitHub project built around cybersecurity "skills" — structured knowledge packs meant to be plugged into an AI coding agent (the kind of setup you'd use with Claude Code) so the agent could build more secure applications on its own. It was a great idea, but it assumed something I didn't have: paid, always-on access to an AI agent. I only have access to a handful of tools with free quotas, used one after another as each runs out.

So I flipped the approach. Instead of packaging security and compliance knowledge for an AI agent to consume, I set out to package it for a *person* to consume — a developer, product manager, or founder who wants to check their own work against real standards, with or without an AI agent in the loop. I gathered the digital-law side (data protection, user rights, cookies, breach obligations) and the application-security side (OWASP ASVS, NIST CSF 2.0, CIS Controls, MASVS, MITRE ATT&CK) and reorganized both into plain, checkable lists. SecureList is the result: a reference you can work through yourself, checklist by checklist, before you ship.

## Purpose

SecureList is an open-source, interactive checklist platform for cybersecurity and digital compliance. It helps someone building a website, web app, mobile app, or backend service verify — in a structured and actionable way — that they've covered the security controls and legal obligations that matter before a production launch.

It deliberately does not try to be a UX/product checklist tool (pricing pages, onboarding flows, design systems, etc.). Its scope is security and digital compliance only.

## Target audience

- **Software engineers** hardening an application before release
- **Product managers / founders** who need to understand what "secure enough" and "compliant enough" mean, without being security or legal experts
- **Small teams without a dedicated security or legal function**, who need a structured starting point rather than scattered advice across dozens of blog posts

## Main features

- **15 topic categories**, each with one or more focused checklists (rather than a handful of long, unfocused ones):
  Identity & Access, Web Application Security, API Security, Mobile Security, Desktop Security, Cloud, Containers & Kubernetes, IoT & Firmware, Detection & Logging, Backup & Recovery, Incident Response, DevSecOps, Governance & Risk, Legal Compliance, and Advanced/Enterprise Threat Detection.
- **Per-item nuance ("tip") field** — short caveats or exceptions shown under an item when a rule isn't absolute (e.g. "SMS can serve as a fallback factor, not the only one — it's vulnerable to SIM swapping").
- **Progress tracking per checklist**, saved locally in the browser (no account required).
- **Plain-text export** of a checklist and its current progress, for pasting into Notion, GitHub issues, Slack, or a ticket.
- **An explicit "orientation, not legal advice" disclaimer** on the Legal Compliance checklists, since obligations differ by country and this tool cannot replace a lawyer.
- **English / French interface** (in progress — see [Localization](#localization)).

## Content structure & taxonomy

Checklist content isn't invented from scratch; it's anchored to recognized frameworks and reorganized into something skimmable:

| Need | Primary source |
|---|---|
| Web application security | OWASP ASVS |
| Common application risks | OWASP Top 10 |
| Mobile security | OWASP MASVS |
| Risk governance | NIST Cybersecurity Framework 2.0 |
| Prioritized defensive controls | CIS Controls v8.1 |
| Attacker techniques (advanced tier) | MITRE ATT&CK |
| Legal/compliance obligations | Official national/regional texts and data-protection authorities |

The initial raw material for the security side was compiled with the help of DeepSeek research and the GitHub repository [`mukul975/Anthropic-Cybersecurity-Skills`](https://github.com/mukul975/Anthropic-Cybersecurity-Skills) — the project mentioned above that inspired this one — then cleaned, deduplicated, and reorganized by hand into the current 15-category structure.

**Legal Compliance content is intentionally general.** It's written as the questions almost every data-protection regime asks in some form (what data, why, what legal basis, what rights, how long, transferred where, cookies, minors, breach procedure), not as a copy of any single country's law. A visible disclaimer reminds users to verify the exact rules for their own country and to consult a lawyer before relying on it for a real decision.

**The Advanced/Enterprise tier is kept separate on purpose.** It covers SOC-level detection engineering (privilege escalation, lateral movement, C2, exfiltration, ransomware behavior) that assumes a dedicated security function or managed detection provider — not something a solo founder needs before a first launch. It's there for teams that grow into needing it.

## Tech stack

- **React 18** + **TypeScript**
- **Vite** for the dev server and build
- **Tailwind CSS** for styling, with a small `shadcn/ui`-based component set
- **lucide-react** for icons
- Hash-based client-side routing (no router library — see `src/router.ts`)
- Checklist progress persisted via `localStorage`, no backend required to run the app

## Installation & setup

**Requirements:** Node.js 18+ and npm.

```bash
# 1. Clone the repository
git clone <repo-url>
cd securelist

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

The app runs at `http://localhost:5173` by default (Vite's default port).

**Other useful commands:**

```bash
npm run build      # Production build, output to /dist
npm run preview    # Preview the production build locally
npm run typecheck  # TypeScript check with no emit
npm run lint       # ESLint
```

No environment variables or external services are required to run SecureList locally — all data ships with the app and all state lives in the browser.

## User manual

1. **Browse by category** from the homepage, or use **Browse all** / the search bar in the header to find a checklist by name.
2. **Open a checklist** to see its items, each with a short title, a plain-language description, and — where relevant — a highlighted tip for nuance or exceptions.
3. **Check off items** as you address them. Progress is saved automatically in your browser for that checklist and picked up again next time you open it.
4. **Reset** a checklist's progress at any time from the button at the top of the list.
5. **Copy as plain text** to export the checklist (with your current progress) for pasting into whatever tool your team actually uses.
6. **Related checklists** are suggested in the sidebar so you can move naturally between adjacent topics (e.g. from Authentication to Governance).

## Localization

SecureList is being built with an English/French interface. The underlying data model supports per-locale content; English is complete across all 15 categories, and French content is being added incrementally, category by category, rather than all at once — both the interface strings and the checklist content itself need translating, and it's being done in reviewable batches.

## Configuration notes for contributors

- Checklist data lives under `src/data/`, one file per category, each exporting an array of `Checklist` objects (see `src/types.ts` for the shape).
- Category metadata (id, display name, tagline, icon, accent) lives in `CATEGORIES` in `src/types.ts`.
- Icons are looked up from a fixed map in `src/components/Icon.tsx` — any icon name referenced in category or checklist data must be imported and registered there, or it silently falls back to a default icon.
- New checklist items should include a `tip` only when there's a genuine caveat or exception to flag — it's meant to stay the exception, not a field filled in on every item.

## License

See [`LICENSE`](./LICENSE) in the repository root.
