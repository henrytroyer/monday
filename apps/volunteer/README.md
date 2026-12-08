# Volunteer portal

Volunteer-facing portal for short-term i58 service. A person signs in, the server finds or creates their row on the Monday Contacts board, and the portal opens. The staff CRM is a different app in this same repository. It stays on http://localhost:4040 and is what ships today at [Admin → Monday Project](https://i58-finance.web.app/admin?tab=monday-project). This portal does not call `mondayApiProxy`, and the browser never holds the Monday token.

**Page map:** [docs/architecture.md](./docs/architecture.md)

## What the next team is finishing

The screens, copy, and preview data are in place so a volunteer can be walked from sign-in through arrival on Lesvos. Three jobs remain:

1. **Finish the front-end design.** Layout, photography, and copy are still being tuned. Preview controls are still on the page. See [Remove before production](#remove-before-production).
2. **Save the portal on Monday.** Contact find-or-create is the only live Monday write. Application answers, preparation documents, notifications, flight details, and field tools are held in browser memory. The shape those saves should take is `src/contract/volunteerApi.ts`. New writes should follow the identity service: verify the Firebase ID token on the server, and keep `MONDAY_API_TOKEN` on the server.
3. **Build the admin portal.** This app has no staff screens. Staff still work in the CRM at the repository root. The portal does not yet tell that CRM that a step was submitted, a certificate was uploaded, or a volunteer arrived. Admin work belongs on the staff side, with the same step ids already copied into `src/contract/volunteerApi.ts` (`SHORT_TERM_STEP_IDS` matches `src/constants/onboardingPipelineSteps.ts`, plus portal-only `guidelines`).

`apps/volunteer` must not import `src/services/`, `src/pages/`, or `server/` from the staff CRM. The comment at the top of `src/contract/volunteerApi.ts` says this app can leave the repository later. Keep that boundary.

## Run

Node 20 or newer. Copy `apps/volunteer/.env.example` to `apps/volunteer/.env`. The Monday token is read from the repository root `.env` (`MONDAY_API_TOKEN`), which `server/identityServer.ts` loads itself. Do not put that token in the Vite env.

```bash
cd apps/volunteer
npm install
npm run identity
```

In a second terminal:

```bash
cd apps/volunteer
npm run dev
```

Open **http://localhost:4050**.

`npm run identity` listens on http://127.0.0.1:4051. Vite proxies `/api/volunteer-identity` to it. `GET http://127.0.0.1:4051/health` reports whether the Monday token is present.

Until `VITE_FIREBASE_API_KEY` is set, the landing page shows **Sign in** and **Create account** instead of **Continue with Google**. Those buttons never touch Monday.

| Email | What opens |
| --- | --- |
| `jane.miller@example.com` | Fixture for Lesvos, Summer 2026. Getting Started, General Information, and Passport Details are finished, and the background check is waiting. With the home arrows on, sign-in opens the Application preview, which draws every application step complete. Turn the arrows off to see those fixture statuses. |
| Any other email, via Create account | A new preview application on the welcome home. |
| An unknown email, via Sign in | “No account” screen, with a path into Create account. |

The mock account picker also lists Alex Chen (`alex.chen@example.com`). Choosing Alex from Sign in is treated as unknown until that email has been created in this browser session.

There is no URL router. Refreshing the browser clears the in-memory application. A real Google session survives the refresh and returns the person to the profile form, because the portal record was never loaded from Monday.

## How a volunteer moves

The header logo returns Home. Sign out returns to the landing page. There is no browser-back between portal screens.

Before arrival, the header offers Home and Sign out. After arrival it also offers Guidelines & Faith, Vision & Values, General Info, and My Info. General Info opens Orientation Info, Practical Info, Galini Rules, and Org Chart. Orientation, Practical Info, and Galini Rules show their Lesvos pages only when the assignment or a location preference matches Lesvos. Every other place shows: “Local guidance for your location is not in the portal yet.” Org Chart still opens. Germany uses the Germany photograph and hides the service-period card on the pre-arrival home.

Homes, in order:

1. **Welcome.** “Begin i58 Volunteer Application” opens Getting Started.
2. **Application.** Ten bubbles, a next-step pill, and a departure-progress ring. A bubble opens that form. The ring opens a dialog. It does not change pages.
3. **Thanks.** Submitting Guidelines plays this overlay on the form, then opens preparation. The home arrows can also hold the overlay on screen as its own stop.
4. **Preparation.** Ten more bubbles. Background check, Safeguarding certificate, Flights, and Team Training open their own screens. Final check-list opens a panel on this home. The other bubbles are staff or system steps and do not navigate.
5. **Arrived.** Field photograph, notifications, Lesvos schedules (or the local-guidance note), service period, and field tools. Tools open as dialogs: Book a Vehicle, Camp and Team Photos, i58 Feedback, and Incident Report. Away from Lesvos, only feedback is offered.

On the application forms, **Home** leaves the step. **Back** moves to an earlier page of the same step. **Next Step** walks forward. Spouse Application is one page when the spouse is not joining, and four pages when they are. Submitting Guidelines marks that step complete, which is what reveals preparation. The on-field home is meant to appear the day after departure (`src/lib/fieldArrival.ts`).

The full path, including which bubbles open a screen, is in [docs/architecture.md](./docs/architecture.md).

## What is live, and what is still in the browser

| Piece | Today |
| --- | --- |
| Google sign-in | Live when `apps/volunteer/.env` has the i58-finance Firebase web config. Otherwise the mock buttons. |
| Find or create a Contacts row | Live through the identity service, when `MONDAY_API_TOKEN` is set. |
| Application answers, files, notifications, flights, vehicles, checklists | Browser memory for this tab. `jane.miller@example.com` is the only built-in fixture. |
| Staff review, pastor reference, acceptance, chat groups | Drawn on the preparation home. Nothing writes them to Monday. |

Identity rules, implemented in `src/identity/resolveContactIdentity.ts`:

- Email and Alt Email are the only automatic match. One match opens the portal and fills blank phone, address, and date of birth.
- No match creates a contact. The live Contacts board stores the role on the Type column, not a Tags column (`src/identity/mondayContactIdentity.ts`).
- One phone plus last-name match asks the person to confirm. Yes keeps that contact and stores the Google address in Alt Email. No stops for a staff person.
- Two emails, or several phone matches, stop for a staff person. Nothing is merged.

Contacts board id: `VOLUNTEER_CONTACTS_BOARD_ID`, else `VITE_CONTACTS_BOARD_ID` from the root `.env`, else `2463183745`.

## Code map

```
apps/volunteer/
├── src/App.tsx            Screen state. No react-router.
├── src/screens/           One file per page
├── src/components/        Header, shells, bubbles, dialogs
├── src/process/           Application step order, fields, and open rules
├── src/lib/               Journey, preparation, field tools, copy
├── src/contract/          volunteerApi.ts — types for the future save API
├── src/identity/          Firebase client, profile, Monday match decision
├── src/mock/              Jane Miller fixture and the mock status client
├── server/identityServer.ts
└── public/brand/          Photographs and marks
```

`src/App.tsx` is the only place that changes screens. `handleGoTo` accepts a `PortalDestination` from `src/lib/nav.ts`. Form drafts update `me` through `onUpdateMe`. While the person is on the mock sign-in, those updates are remembered for that email until refresh (`src/lib/portalSession.ts`).

## Remove before production

These controls are labeled “Remove before production” on the page.

| Flag | File | What to do |
| --- | --- | --- |
| `PREVIEW_HOME_STEPPER` | `src/lib/previewHomeStepper.ts` | Remove the flag, the home arrows, and this file. The arrows only change which homepage is on screen. They do not write the account. |
| `PREVIEW_DOCUMENT_STAGE_ARROWS` | `src/lib/preparationDocuments.ts` | Turn the flag off and remove the arrow rows on Background check, Safeguarding certificate, Flights, Team Training, and Chat groups. |
| `PREVIEW_OPEN_ANY_STEP` | `src/process/previewAccess.ts` | Set it to `false`. A step then opens only after the previous one is finished. Getting Started stays open. |
| Place arrows | `src/lib/previewPlace.ts` | Remove the file and the Greece / Germany arrows. They preview a location. They do not write the account. Greece is the Lesvos look. |

The arrived-only menu is currently tied to the home stepper: `homeOnly={PREVIEW_HOME_STEPPER && previewHome < 4}` in `src/App.tsx`. Turning the stepper off without another condition shows Guidelines & Faith, Vision & Values, General Info, and My Info during the application. After the stepper is gone, keep `homeOnly` true until `arrivedInEurope` is true.

Placeholder links that must be replaced with the real provider flow:

- Background check opens Sterling Volunteers in a new tab and does not submit anything (`src/lib/preparationDocuments.ts`).
- Safeguarding opens Kaya Connect the same way.
- Certificate files and the profile photo are local file names, or an in-memory data URL that a reload clears.

## Production

Deploy `volunteerIdentity` from henrytroyer/i58finance (`functions/src/api/volunteerIdentity.ts`). It uses the existing `MONDAY_API_TOKEN` secret and verifies a Firebase ID token. It is not an admin route. Set `VITE_VOLUNTEER_IDENTITY_URL` to that function and add the volunteer host to the Firebase authorized domains.

Vite bakes `VITE_*` at build time. Local `.env` is not used on the hosted site. A new public env var has to be added to this app’s `.env.example` and to the i58finance deploy workflows before it will exist in production. See the repository root `README.md`.

This portal is not part of the CRM auto-deploy. Pushing the CRM to `main` rebuilds Admin → Monday Project. It does not publish this app.

## Scripts

Run these in `apps/volunteer`.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Vite on port 4050 |
| `npm run identity` | Find-or-create service on port 4051 |
| `npm run typecheck` | Typecheck |
| `npm run lint` | ESLint for this app |
| `npm test` | Identity, portal, and mock-client tests |
| `npm run build` | Production build to `dist/` |
| `npm run validate` | typecheck, then test, lint, and build |

The repository root has its own `npm run lint`, and that command currently fails on older CRM files. Lint this app from `apps/volunteer`. Do not treat a root lint failure as a failure of the portal.

## Checkout

Application-form work through 8 December 2026 is on `main`. Cloning `main` includes the forms, mock sign-in, and the handoff in this folder.
