# Volunteer portal — project record

Harrison Herschberger  
i58  
7 December 2026

Prepared for my supervising professor. This is the record of receiving the volunteer portal, building it, and handing it to the other i58 developers. The engineering handoff they will use day to day is `apps/volunteer/README.md` and `apps/volunteer/docs/architecture.md`.

The course title and professor’s name are not in the repository. Add them on the cover page if the assignment asks for them.

## The product

i58 sends short-term volunteers to serve refugees in Europe. The organization already had a staff CRM in the `henrytroyer/monday` repository, connected to Monday.com and used by the team at Admin → Monday Project. That CRM is for staff. Volunteers did not have a place of their own.

This project is that place: a portal at `apps/volunteer` where a person signs in with Google, is matched to a Monday contact, and then walks from the application through preparation and arrival. I built the volunteer-facing screens and the contact match. I did not build the staff admin screens, and I did not store the application itself on Monday. Those two jobs are the handoff.

## Time

I did not keep a timesheet. The numbers below come from two records on this machine, and I am keeping them separate so the total is not invented.

**Git, 22 September 2026 through 22 November 2026.** Eighteen commits touch `apps/volunteer`. Sixteen are mine. Two, both on 22 September, are Henry Troyer’s: he added Google sign-in and contact confirmation, then removed the Firebase web API key from the example env file. My commits fall on these days:

| Day | What that commit contains |
| --- | --- |
| 22 Sep 2026 | The first mock portal, as its own app beside the staff CRM. |
| 12 Oct 2026 | The portal opens after Google sign-in and a confirmed contact. |
| 13 Oct 2026 | Home refresh, and the mock sign-in brought back for local work. |
| 17 Oct 2026 | Progress shown as phases, and the visual language lined up with the i58 site. |
| 28 Oct 2026 | The journey from the application through arrival in Europe. |
| 31 Oct 2026 | The field home, preparation steps, and Guidelines & Faith. |
| 5 Nov 2026 | My Info, preparation cards, Vision & Values, the submit thank-you, and field tools. |
| 9 Nov 2026 | Vehicle booking, team photos, and feedback for an arrived volunteer. |
| 11–12 Nov 2026 | Core values, the rest of the field home, general info, and the shared footer. |
| 14 Nov 2026 | Controls beside the General Info cards. |
| 17 Nov 2026 | The portal shaped around assigned dates and the page design already in use. |
| 21 Nov 2026 | Certificate pages, notifications, the footer, and the home progress treatment. |
| 22 Nov 2026 | General Info as a card grid, and the notification panel and vehicle dialog fitted to the page. |

Hours for 22 September through 1 November are not in the session log below. The commits show that the work happened. They do not say how many hours each day took.

**Editor session log, 2 November 2026 through 7 December 2026.** The coding sessions still stored for this project and for the parent Monday project record a timestamp on each request I sent. I treated a gap longer than 90 minutes as a new session, then measured from the first request in a session to the last. That sum is **38.2 hours across 13 days and 18 sessions**.

| Day | Session span |
| --- | --- |
| 2 Nov | 1.2 h |
| 3 Nov | 0.6 h |
| 5 Nov | 3.8 h |
| 9 Nov | 6.4 h |
| 10 Nov | 1.8 h |
| 11 Nov | 1.6 h |
| 12 Nov | 4.5 h |
| 14 Nov | 0.6 h |
| 17 Nov | 1.2 h |
| 21 Nov | 4.6 h |
| 22 Nov | 2.6 h |
| 24 Nov | A single check-in, no measurable span |
| 7 Dec | 9.5 h |
| **Logged span** | **38.2 h** |

This 38.2 hours is a session span, not a punch clock. It includes time I spent reading the result, deciding the next change, and waiting while a change was made. It excludes work I did away from those sessions. It also excludes the September and October foundation, which exists in git and not in this log.

The honest summary I can sign is this: the portal was built between 22 September and 7 December 2026; the part with a measured session log is 38.2 hours from 2 November through 7 December; the earlier weeks are real and untimed.

The last git commit is 22 November. The application-form work after that, including the 7 December session, is still in the local working tree. It is part of the product I am handing off, and it is not on GitHub until it is committed.

## Receiving the project

I received an existing codebase, not a blank repository. `henrytroyer/monday` was already the volunteer-operations CRM: Contacts, short-term and long-term applications, recruitment, and a local Monday proxy. Production for that CRM was already the i58 finance admin site. The rule for the team was to work in this repository and not in the archived prototype.

What I was asked to add was the volunteer’s side of that system. On 22 September I added `apps/volunteer` as a separate app with mock status data, so the volunteer UI could be built without going through the staff proxy. The same day, Henry Troyer landed Google sign-in against the i58-finance Firebase project and the first contact-confirmation path, and he kept the Firebase web key out of the committed example file.

From that point the split was clear, and I kept it:

- Staff keep using the CRM on port 4040.
- Volunteers use this portal on port 4050.
- The browser talks to a small identity service. That service holds the Monday token.
- The portal must not import the staff CRM’s services.

The product I was building toward was a volunteer who can sign in, be found or created on the Contacts board, finish a short-term application, complete preparation, and land on a field home that matches where they are serving. Lesvos has local pages. Other locations are marked as not written yet, rather than showing Lesvos content under the wrong place.

## Building the product

I built it as a clickable preview of the whole journey, then filled the pages. I did not start by wiring every field to Monday. The contact match had to be real, because a wrong merge would attach one person’s Google account to another contact. Everything after that could stay in memory until the screens were right.

**Sign-in and the contact.** If Firebase is configured, the landing page is Google. If it is not, Sign in and Create account run a local preview so the pages can be designed without credentials. After Google, the person enters a profile. The identity service checks the ID token, then looks up Email and Alt Email. One match opens the portal and fills only blank demographic fields. No match creates a contact. One phone number plus a last name asks the person to confirm before the new email is stored. Two emails, or more than one phone match, stops and asks for a staff person. I would rather stop than merge the wrong people.

**The journey on the home page.** The home changes as the volunteer moves. First it welcomes them and offers the application. Then it shows ten steps as bubbles, the next thing they should do, and a ring for progress until departure. After they submit Guidelines, the home becomes preparation: staff steps such as the pastor reference and acceptance, plus the pages they still have to complete. After arrival, the home becomes the field: purpose, notifications, schedules, the service period, and tools for a vehicle, photos, feedback, and an incident report.

**The application itself.** Ten steps, some with several pages: what to bring, getting started, general information, passport, photo, history and skills, family, spouse, term of service, other contacts, and guidelines. Home leaves a step. Back moves inside a step. Next Step continues. If a spouse is not coming, that step is a single question. Submitting Guidelines is the hinge into preparation.

**Preparation and the field.** Background check and the safeguarding certificate are full pages, with placeholder links to Sterling Volunteers and Kaya Connect until the real providers are connected. Flights and team training are their own pages. The final checklist opens on the home. Camp schedules and the field tools open as dialogs, because they are used from the field home rather than as a second site map. My Info, Guidelines & Faith, Vision & Values, and General Info appear in the header once the volunteer has arrived.

**Design in the open.** A large share of the logged hours was visual: matching the i58 site, fitting notifications and dialogs on the page, certificate layouts, photographs, and the application forms. I kept preview arrows on the page so I could move among the five homes, between Greece and Germany, and through certificate states without creating a fake account for each one. Each of those controls is marked “Remove before production.” While they are on, any application step can be opened out of order. At launch, a step waits until the one before it is finished.

**What I left mock on purpose.** Application answers, uploaded file names, notifications, flight itineraries, and vehicle reservations live in the browser tab. `jane.miller@example.com` is a mid-pipeline sample so the application home can be reviewed without filling every form. There is no URL per screen. Refreshing loses the in-memory application. That is acceptable for a design preview and is the main thing the next team has to replace.

Tests cover the identity decision, the step order, the copy, and the field helpers. I treated those as the parts that would be unsafe to “just restyle.”

## Handing the project off

On 7 December 2026 I am handing the portal to the other i58 developers who have been on this work with me. They will finish the visual design, connect the portal data to Monday, and create the admin portal.

What they are receiving:

- This app, runnable at http://localhost:4050, with the identity service on port 4051.
- A README that states what is live, what is still in the browser, how to run it, and which preview flags have to come out.
- A page map of every path a volunteer can take, including bubbles that look clickable and are not.
- The API types in `src/contract/volunteerApi.ts`, which already use the staff pipeline’s step ids so the admin side and this portal can name the same steps.
- A working tree that is ahead of GitHub. `main` was last committed for this app on 22 November 2026. The later form work is local until it is committed and pushed. A clone of GitHub alone is not the whole handoff.

What I am not asking them to rebuild:

- The staff CRM. It already exists in this repository and in production. The admin portal they add should talk to the same boards and the same step ids. It should not be a second copy of the volunteer UI with a staff password.
- The contact match. It is the pattern for later saves: the volunteer proves who they are with Firebase, and only the server talks to Monday.

What I am asking them to finish:

1. Remove the preview arrows and turn ordered steps back on, and keep the full menu hidden until the volunteer has arrived.
2. Replace the Sterling and Kaya placeholder links, and store real files instead of a name held in the tab.
3. Persist the application, preparation, and field data. The browser should keep sending a Firebase token, not a Monday token.
4. Give staff a way to mark references, acceptance, certificates, training, and arrival, and have those marks show up on the volunteer’s home.
5. Write the local pages for locations other than Lesvos, or keep the current note until that copy exists.

I am handing off a portal a volunteer can already walk through, with the dangerous identity decision implemented and the rest of the data still waiting for a real save. That is the boundary I want the next team to start from.

## Sources for the time figures

- `git log` for `apps/volunteer` on `henrytroyer/monday`, read 7 December 2026. Eighteen commits, 22 September 2026 through 22 November 2026. Author names on those commits are Harrison Herschberger (16) and Henry Troyer (2).
- Local coding-session timestamps for this portal and for the parent Monday project, 2 November 2026 through 7 December 2026. Sessions were split on a gap longer than 90 minutes. The 38.2 hours is the sum of those first-to-last spans.
