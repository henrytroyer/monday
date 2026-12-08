# Volunteer CRM (monday.com)

React + TypeScript volunteer operations dashboard connected to live monday.com boards (Contacts, Applications, Donations).

**Production (i58 finance Admin):** open **Admin → Monday Project** at
`https://i58-finance.web.app/admin?tab=monday-project`. Live API calls use Cloud Function
`mondayApiProxy` (admin Firebase Auth + Secret Manager `MONDAY_API_TOKEN`). CRM source is
mounted from this repo into `i58-receipts-v2` via the Vite `@monday` alias.

**Auto-deploy:** pushing (or merging) to this repo’s `main` triggers
`repository_dispatch` → i58finance workflow **Deploy Monday CRM (Hosting)**, which rebuilds
Admin with the new CRM. One-time setup: add GitHub secret `I58FINANCE_DISPATCH_TOKEN` on
**henrytroyer/monday** — a classic PAT (or fine-grained token) with access to
`henrytroyer/i58finance` that can create `repository_dispatch` events (classic: `repo` scope).

**Production env vars:** Vite bakes `VITE_*` values at build time. Local `.env` is not used on
`i58-finance.web.app`. When you add a new board id or column override here, also add it to
**henrytroyer/i58finance** workflows
[`.github/workflows/deploy-monday-crm.yml`](https://github.com/henrytroyer/i58finance/blob/main/.github/workflows/deploy-monday-crm.yml)
and
[`.github/workflows/deploy-prod.yml`](https://github.com/henrytroyer/i58finance/blob/main/.github/workflows/deploy-prod.yml)
under the **Create environment file** step, then redeploy hosting.

**New collaborator (local)?** Start here: **[COLLABORATOR_SETUP.md](./COLLABORATOR_SETUP.md)**

## Quick start

```bash
git clone https://github.com/henrytroyer/monday.git
cd monday
npm install
npm run setup
# Edit .env — enable LIVE block and add your MONDAY_API_TOKEN
npm run verify
npm run dev:live
```

Open **http://localhost:4040**

| Command | Purpose |
|---------|---------|
| `npm run setup` | Create `.env` from `.env.example` |
| `npm run verify` | Check configuration before running |
| `npm run dev:live` | Start Monday proxy + dev server |
| `npm run dev` | Dev server only (mock mode or if proxy already running) |

**Requirements:** Node 20+ (see `.nvmrc`), monday.com workspace access, your own API token.

## What this app does

- **Contacts** — master list with tags, donations, email threads, internal notes
- **Short-term applications** — pipeline, filters, volunteer detail, onboarding progress
- **Long-term applications** — pipeline, on-field view, and references from Volunteer Service - Long Term board
- **Recruitment** — prospect tracking with notes
- **Email templates** — read-only catalog

Mock mode (`VITE_USE_MOCK_DATA=true`) uses fixture data with no API calls. See [docs/crm-local-dev.md](./docs/crm-local-dev.md).

## Documentation

| Doc | Purpose |
|-----|---------|
| [COLLABORATOR_SETUP.md](./COLLABORATOR_SETUP.md) | **Start here** — clone, token, live setup |
| [docs/crm-local-dev.md](./docs/crm-local-dev.md) | Mock vs live, safety flags, network URLs |
| [docs/crm-contacts.md](./docs/crm-contacts.md) | Contacts board schema |
| [docs/crm-column-mapping.md](./docs/crm-column-mapping.md) | Applications column mapping |
| [docs/crm-board-view-setup.md](./docs/crm-board-view-setup.md) | Board View + tunnel inside monday.com |
| [apps/volunteer/README.md](./apps/volunteer/README.md) | Volunteer portal handoff — run, Monday boundary, preview flags (localhost:4050) |
| [apps/volunteer/docs/architecture.md](./apps/volunteer/docs/architecture.md) | Volunteer portal page map |

## Mailchimp contact sync

This repo also includes a script to sync monday.com contacts to Mailchimp.

```bash
npm run sync:contacts
```

See [SETUP_OTHER_MACHINE.md](./SETUP_OTHER_MACHINE.md#mailchimp-contact-sync) for Mailchimp env vars and GitHub Actions setup.

## Board View development

To run inside monday.com as a custom Board View:

```bash
npm run dev              # terminal 1
npm run monday:tunnel    # terminal 2 — paste tunnel URL into Developer Center
```

## Project structure

```
monday/
├── src/
│   ├── components/     # UI (applications, contacts, recruitment, layout)
│   ├── hooks/          # Data hooks (pipeline, contacts, Monday context)
│   ├── services/       # Monday GraphQL, storage, QuickBooks
│   ├── config/         # Board IDs, column maps
│   └── pages/          # Dashboard pages
├── server/             # monday-api-proxy, quickbooks-proxy
├── scripts/            # setup, verify, sync
└── docs/               # CRM documentation
```

## License

Private project for i58 volunteer operations development.
