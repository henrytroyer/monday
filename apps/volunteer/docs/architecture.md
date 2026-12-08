# Volunteer portal — page map

Every place a person can open in `apps/volunteer`, and the control that takes them there. There is no URL per page. `src/App.tsx` holds the current screen. `handleGoTo` is the only way to change it. Refreshing the browser clears the in-memory application. A Google session can survive that refresh and return the person to the profile form, because the application is not loaded from Monday.

Read this with [the README](../README.md).

## Rules that apply on every portal page

- The header mark always goes Home.
- Sign out always returns to the landing page and clears the application.
- Before arrival, the header offers only Home and Sign out. Guidelines & Faith, Vision & Values, General Info, and My Info are not in the menu yet.
- After arrival, those items are in the menu. From any of them you can open any other without going Home first. On a phone, Menu opens the same list.
- Opening Background check, Safeguarding, Flights, or Team Training leaves the header highlighting Home. Back on those pages returns to the preparation home.
- A home bubble always opens **page 1** of that step, even if the person had already moved deeper into it. Typed answers are still saved. The page counter starts over.
- Inside a step, **Back** moves to the previous page of that same step. **Home** leaves the step and returns to the application home. Back never crosses into the previous step. To reopen an earlier step, go Home and choose its bubble.
- **Next Step** on the last page of a step opens page 1 of the following step. It does not stop on Home.
- With `PREVIEW_OPEN_ANY_STEP` on, any application bubble opens. At launch, set that flag to false. A bubble then opens only after the previous step is finished. Getting Started stays open.
- The home arrows, the Greece / Germany arrows, and the certificate-stage arrows are build tools. They are named where they change which page is on screen. Each one is marked “Remove before production.”

The arrived-only menu is currently tied to the home arrows: `homeOnly={PREVIEW_HOME_STEPPER && previewHome < 4}` in `src/App.tsx`. After those arrows are removed, keep the full menu hidden until `arrivedInEurope` is true. Otherwise the four extra header items appear during the application.

## 1. Sign-in pages

Until Firebase is configured, the landing page shows Sign in and Create account. Those never call Monday. With Firebase configured, the landing page shows Continue with Google only.

```mermaid
flowchart TD
  land[Landing]
  mockIn[Sign in]
  mockNew[Create account]
  missing[No account for that email]
  google[Google account picker]
  profile[Profile form]
  confirm[Is this you]
  staff[A staff person needs to help]
  welcome[Welcome home]
  appHome[Application home]

  land -->|Sign in| mockIn
  land -->|Create account| mockNew
  land -->|Continue with Google| google
  mockIn -->|Back| land
  mockNew -->|Back, opened from landing| land
  mockNew -->|Back, opened from no-account| missing
  mockIn -->|jane.miller@example.com| appHome
  mockIn -->|an email created earlier in this tab| welcome
  mockIn -->|any other email| missing
  missing -->|Create account| mockNew
  missing -->|Back| mockIn
  mockNew -->|new email| welcome
  mockNew -->|email that already exists| welcome
  google --> profile
  profile -->|Continue, email found or contact created| welcome
  profile -->|Continue, one phone and last name| confirm
  profile -->|Continue, two emails or several phone matches| staff
  confirm -->|Yes, this is me| welcome
  confirm -->|No| staff
  profile -->|Sign out| land
  confirm -->|Sign out| land
  staff -->|Sign out| land
```

Jane Miller’s saved fixture is mid-pipeline (Lesvos, Summer 2026, through Passport Details). With the home arrows on, her sign-in opens the Application preview and draws every application step complete. Turn the arrows off to see the fixture’s own step statuses. A brand-new mock account opens the welcome home.

Create account for an email that already exists signs that person in and shows “An account with that email already exists. Signed you in.”

## 2. The five homes

These are one `HomeScreen`. Which one shows depends on the account.

| Home | When it shows | What is on it |
| --- | --- | --- |
| Welcome | Account exists, application not started, every step still `not_started` | Greeting, and Begin i58 Volunteer Application |
| Application | Application started, Guidelines not submitted | Ten step bubbles, next-step pill, progress ring, service-period card unless the place is Germany |
| Thanks | Guidelines just submitted, and also home-arrow stop 3 | Thank-you overlay. It closes itself and opens Preparation. The arrow stop holds it on screen. |
| Preparation | Guidelines submitted, not yet arrived | Ten preparation bubbles, and the “day after you depart” notice when a departure date is set |
| Arrived | `arrivedInEurope`, meant to flip the day after departure | Field photo, notifications, Lesvos schedules or the local-guidance note, service period, field tools, and the full header |

```mermaid
flowchart TD
  welcome[Welcome home]
  advice[1a What you will need]
  appHome[Application home]
  forms[An application form]
  thanks[Thank-you overlay]
  prep[Preparation home]
  doc[Background check, Safeguarding, Flights, or Team Training]
  check[Final check-list panel]
  field[Arrived field home]

  welcome -->|Begin i58 Volunteer Application| advice
  advice -->|Home| appHome
  appHome -->|a step bubble or the next-step pill| forms
  forms -->|Home| appHome
  forms -->|Submit on Guidelines, then the overlay| thanks
  thanks -->|Overlay finishes| prep
  prep -->|Background check, Safeguarding, Flights, Team Training| doc
  doc -->|Back| prep
  prep -->|Final check-list| check
  check -->|Close or Escape| prep
  prep -->|day after departure| field
```

Controls that stay on the home instead of opening a page:

| Control | Home | Where it goes |
| --- | --- | --- |
| Begin i58 Volunteer Application | Welcome | Sets `applicationStarted` and opens What you will need |
| Step bubble | Application | Page 1 of that step, if the step is allowed to open |
| Next-step pill | Application | Page 1 of the step that still needs the volunteer |
| Progress until departure | Application | Departure-progress dialog. Close or Escape returns to the same home. The slices are not links. |
| Short-Term Requirements | Application, when the place is not Germany | Requirements dialog. Close or Escape returns to the same home. |
| Final check-list bubble | Preparation | Checklist panel on this home. Passport, credit/debit card, season-appropriate clothing. Close returns here. |
| Application received, Pastor reference sent, Pastor reference received, Acceptance | Preparation | Nowhere. They are staff steps. |
| Chat groups | Preparation | Nowhere. Preview arrows under the bubble cycle its waiting state. |
| Notifications | Application, Preparation, Arrived | The panel rolls open on the photograph. It does not change pages. |
| Camp Schedule, i58 Birthdays & Events, Cleaning Schedule | Arrived, Lesvos only | A dialog each. Close or Escape returns to the field home. |
| Book a Vehicle, Camp and Team Photos, i58 Feedback, Incident Report | Arrived, Lesvos | A dialog each. Close returns to the field home. A vehicle booking is stored on the in-memory account. |
| i58 Feedback only | Arrived, anywhere that is not Lesvos | The other three tools and the three schedules are omitted. The schedules row is the sentence “Local guidance for your location is not in the portal yet.” |

Home arrows, while they remain, jump among Welcome, Application, Thanks, Preparation, and Arrived without writing the account. Greece / Germany arrows change the photograph and whether Lesvos pages are offered. They do not write the account either.

## 3. Application, page by page

Twenty pages. The forward walk is below. From **every** one of these pages, Home returns to the application home. The header mark does the same. Sign out returns to the landing page.

A bubble on the application home opens the first page of that step only:

| Bubble | Opens |
| --- | --- |
| Getting Started | What you will need |
| General Information | General Information |
| Passport Details | Passport Details |
| Profile Photo | Profile Photo |
| History / Skills / Languages | History |
| Family Status | Family Status |
| Spouse Application | Spouse, joining question |
| Term of Service | Term of Service |
| Other Contacts | Church Info |
| Guidelines | Personal Conduct |

```mermaid
flowchart TD
  home[Application home]
  advice[What you will need]
  start[Getting Started]
  general[General Information]
  passport[Passport Details]
  photo[Profile Photo]
  history[History]
  skills[Skills]
  languages[Languages]
  family[Family Status]
  join[Spouse: is your spouse joining]
  spass[Spouse: Passport]
  sphoto[Spouse: Profile Photo]
  story[Spouse: Testimony, languages, skills]
  term[Term of Service]
  church[Church Info]
  parents[Parents Info]
  emergency[Emergency Contact Info]
  account[Accountability Info]
  conduct[Personal Conduct]
  dress[Dress Code]
  thanks[Thank-you overlay]
  prep[Preparation home]

  home -->|Getting Started bubble or Begin| advice
  advice -->|Continue| start
  start -->|Back| advice
  start -->|Next Step, answer is No| general
  general -->|Next Step| passport
  passport -->|Next Step| photo
  photo -->|Next Step| history
  history -->|Continue| skills
  skills -->|Back| history
  skills -->|Continue| languages
  languages -->|Back| skills
  languages -->|Next Step| family
  family -->|Next Step| join
  join -->|Next Step, spouse is not joining| term
  join -->|Continue, spouse is joining| spass
  spass -->|Back| join
  spass -->|Continue| sphoto
  sphoto -->|Back| spass
  sphoto -->|Continue| story
  story -->|Back| sphoto
  story -->|Next Step| term
  term -->|Next Step| church
  church -->|Continue| parents
  parents -->|Back| church
  parents -->|Continue| emergency
  emergency -->|Back| parents
  emergency -->|Continue| account
  account -->|Back| emergency
  account -->|Next Step| conduct
  conduct -->|Continue| dress
  dress -->|Back| conduct
  dress -->|Submit| thanks
  thanks -->|Overlay finishes| prep
```

### What you will need

`InformationNeededScreen`. Heading: “Be advised that you will need.” Sections on the same page: contact info, passport photo, profile photo. They do not navigate.

| Control | Goes to |
| --- | --- |
| Continue | Getting Started |
| Home | Application home |

There is no Back on this page. It is the first page of step 1.

### Getting Started

`GettingStartedScreen`. Banner: “A few things to get started...” Name, first name, email, and “Have you volunteered with i58 previously?”

| Control | Goes to |
| --- | --- |
| Back | What you will need |
| Home | Application home |
| Next Step, and the answer is No | General Information |
| Next Step, and the answer is Yes | Stays here. The page says “Returning volunteer steps come next.” That path has no next page yet. |

### General Information

`GeneralInformationScreen`. One page: gender, birthdate, phone, street, city, state, postal code, country.

| Control | Goes to |
| --- | --- |
| Home | Application home |
| Next Step | Passport Details |

### Passport Details

`PassportDetailsScreen`. One page: passport photo, passport number, expiration.

| Control | Goes to |
| --- | --- |
| Home | Application home |
| Next Step | Profile Photo |

### Profile Photo

`ProfilePhotoScreen`. One page: the photo, with the example and the requirements on the same page.

| Control | Goes to |
| --- | --- |
| Home | Application home |
| Next Step | History |

### History / Skills / Languages

`HistorySkillsLanguagesScreen`. Three pages. The bubble and a fresh visit always open History.

| Page | On the page | Back | Forward |
| --- | --- | --- | --- |
| History | Medical, international travel, how you heard about i58, why you want to volunteer, testimony | none | Continue to Skills |
| Skills | Occupation, skills, other skills, leadership | History | Continue to Languages |
| Languages | Languages, other language | Skills | Next Step to Family Status |

Home on all three returns to the application home.

### Family Status

`FamilyStatusScreen`. One page: marital status, and children 18 and under when that applies. Adding a child stays on this page.

| Control | Goes to |
| --- | --- |
| Home | Application home |
| Next Step | Spouse, joining question |

### Spouse Application

`SpouseApplicationScreen`. The bubble opens the joining question.

| Page | On the page | Back | Forward |
| --- | --- | --- | --- |
| Joining | “Is your spouse joining you?” | none | Next Step to Term of Service when the answer is No. Continue to Passport when the answer is Yes. Yes also shows Spouse Information on this same page: name, email, phone, previous volunteer, birthdate, gender. |
| Passport | New passport photo, number, and expiration when the passport was updated | Joining | Continue to Profile Photo |
| Profile Photo | Whether to update the photo, and the new photo when yes | Passport | Continue to Testimony, languages, and skills |
| Testimony, languages, and skills | Testimony, languages, skills, medical | Profile Photo | Next Step to Term of Service |

Home on every spouse page returns to the application home. Choosing No never opens Passport, Profile Photo, or Testimony.

### Term of Service

`TermOfServiceScreen`. One page: location preferences, length, and the travel note.

| Control | Goes to |
| --- | --- |
| Home | Application home |
| Next Step | Church Info |

### Other Contacts

`OtherContactsScreen`. The bubble opens Church Info. The banner “Other Contacts” stays above all four pages.

| Page | On the page | Back | Forward |
| --- | --- | --- | --- |
| Church Info | Church, pastor name, pastor email, pastor phone | none | Continue to Parents Info |
| Parents Info | Parents’ names, living or not, parent email and phone | Church Info | Continue to Emergency Contact Info |
| Emergency Contact Info | Name, email, phone, relationship | Parents Info | Continue to Accountability Info |
| Accountability Info | Accountability partner, and whether i58 may contact someone on the field | Emergency Contact Info | Next Step to Personal Conduct |

Home on all four returns to the application home.

### Guidelines

`GuidelinesScreen`. The bubble opens Personal Conduct.

| Page | On the page | Back | Forward |
| --- | --- | --- | --- |
| Personal Conduct | Personal conduct and the general dress note, each with an agreement | none | Continue to Dress Code, after the personal agreement is checked |
| Dress Code | Ladies and men, with an agreement | Personal Conduct | Submit, after the dress agreement is checked |

Submit saves the step as complete, plays the thank-you overlay on this page, and then opens the preparation home. Home on both pages returns to the application home. There is no Next Step label here. The last button is Submit.

## 4. Preparation pages

These replace the application bubbles after Guidelines is submitted. Back on each page below returns to the preparation home. They are not part of the application’s Home / Next Step chain.

| Page | How it opens | What you can do without leaving | How you leave |
| --- | --- | --- | --- |
| Background check | Background check bubble | The page is one screen with two parts: fill out the check, and upload it. “Open Sterling Volunteers” opens a new browser tab and does not record a result. The Good Deed Code stays on this page. Upload keeps you here. If the team dates say the check is not open yet, the provider link is replaced by that note. | Back, header mark, or Sign out |
| Safeguarding certificate | Safeguarding certificate bubble | Same screen shape. “Open Kaya Connect” opens a new tab and does not record the course. Upload keeps you here. | Back, header mark, or Sign out |
| Flights | Flights bubble | One itinerary page. Share itinerary and Download itinerary stay here. Greece / Germany arrows swap the banner and the ticket. They do not open another portal page. While the staff upload is still waiting, the share and download buttons are hidden and the waiting line shows instead. | Back, header mark, or Sign out |
| Team Training | Team Training bubble | One page: dates, length, Lancaster, lodging. Share and download stay here. While the staff upload is waiting, those buttons are hidden. | Back, header mark, or Sign out |
| Final check-list | Final check-list bubble | A panel on the preparation home, not its own screen. Three checks. | Close or Escape |

Staff bubbles that do not open a page: Application received, Pastor reference sent, Pastor reference received, Acceptance, Chat groups.

Preview arrows on the certificate cards, Flights, Team Training, and Chat groups cycle a fake staff status. They do not navigate.

## 5. After arrival

The header is the way around this part of the portal. From Home, Guidelines & Faith, Vision & Values, any General Info page, or My Info, each of the others is one click. General Info is a menu on a wide screen and a nested list inside Menu on a phone. Choosing a General Info item opens that page directly.

```mermaid
flowchart LR
  field[Arrived home]
  faith[Guidelines and Faith]
  vision[Vision and Values]
  ori[Orientation Info]
  prac[Practical Info]
  gal[Galini Rules]
  org[Org Chart]
  mine[My Info]

  field --- faith
  field --- vision
  field --- ori
  field --- prac
  field --- gal
  field --- org
  field --- mine
  faith --- vision
  faith --- mine
  vision --- ori
  prac --- gal
  org --- mine
```

The lines mean any of these pages can open any other. The mark on each of them returns to the arrived home. Sign out returns to the landing page. None of these pages has a Back button into the application.

Orientation Info, Practical Info, and Galini Rules show their Lesvos cards only when the location or a location preference matches Lesvos. Otherwise the page is the title plus “Local guidance for your location is not in the portal yet.” Org Chart still opens.

### Guidelines & Faith

`GuidelinesFaithScreen`. One scrolling page: personal conduct, dress code, and the general dress note. Nothing on the page opens another screen. Leave by the header.

### Vision & Values

`VisionValuesScreen`. One scrolling page: mission, vision, and core values. Leave by the header.

### Orientation Info

`OrientationInfoScreen`. A grid of cards. A card opens a dialog. Back, Escape, or a click on the dimmed page closes the dialog and returns to the same grid. It does not go Home.

| Card | Dialog contains |
| --- | --- |
| Lodging | Lodging and utilities |
| Laundry | Laundry and cleaning |
| Schedule | Solo Night, Worship Night, Sunday Service, Small Groups |
| The Brick | Front-door code |
| POC’s | Interactions with POC’s |
| Vehicles | Vehicle notes and damage costs |
| Bikes | Bike lock |
| SIM Cards | SIM cards |
| Bunker | Office door |
| Storage | Storage room |
| WhatsApp | Chat list |
| Other Tips | Other tips |

### Practical Info

`PracticalInfoScreen`. Same card-and-dialog pattern. Back closes the dialog onto the grid.

| Card |
| --- |
| Panagiouda Food |
| Panagiouda Grocery |
| Pharmacy |
| Parking |
| Mytilini Food |
| Mytilini Grocery |
| ATM |
| Electronics |
| People asking for money |
| Dehumidifiers |
| Mailing address |

Mailing address can copy the address onto the clipboard and stays in the dialog.

### Galini Rules

`GaliniRulesScreen`. Same card-and-dialog pattern.

| Card |
| --- |
| WiFi |
| Hot Water |
| Electricity |
| AC |
| Heat |
| Doors |
| Toilet Paper |
| Roof |
| Noise Level |
| Departure |

WiFi can copy the password and stays in the dialog.

### Org Chart

`OrgChartScreen`. One page. The chart pans inside the page. Leave by the header.

### My Info

`VolunteerInfoScreen`. One scrolling page, not a set of routes. The blocks on it are Profile, Documents, Passport, and Flights.

| Control | Stays or leaves |
| --- | --- |
| Edit | Stays. Phone, email, birthday, and address become fields. Save and Cancel stay on My Info. Replace photo stays on My Info. |
| Message us | Opens the mail app to the coordinator. The portal page stays put. |
| Documents count, when something is on file | Scrolls down to the Documents block |
| Application document | Opens a dialog that walks the twenty application pages in order, read-only. Previous page and Next page move inside that dialog. The buttons on those copies do not submit and do not change the portal page. Close returns to My Info. Download stays in the flow of that card. |
| A preparation document thumbnail | Download. Stays on My Info. |
| A flight thumbnail | Opens the itinerary dialog. Close returns to My Info. This is not the Flights preparation page. |
| Greece / Germany arrows | Swap the flight copies on this page. They do not open another screen. |

## 6. Screen files

| File | Pages it actually shows |
| --- | --- |
| `LandingScreen` | Landing, through `GoogleSignInScreen` |
| `SignInScreen` | Mock sign-in |
| `CreateAccountScreen` | Mock create account |
| `NotFoundScreen` | Unknown email |
| `ProfileScreen` | Profile form after Google |
| `IdentityResultScreen` | Is this you, or the staff stop |
| `HomeScreen` | Welcome, application, thanks, preparation, arrived |
| `InformationNeededScreen` | What you will need |
| `GettingStartedScreen` | Getting Started |
| `GeneralInformationScreen` | General Information. This is the application form, not the General Info menu. |
| `PassportDetailsScreen` | Passport Details |
| `ProfilePhotoScreen` | Profile Photo |
| `HistorySkillsLanguagesScreen` | History, Skills, Languages |
| `FamilyStatusScreen` | Family Status |
| `SpouseApplicationScreen` | Joining, Passport, Profile Photo, Testimony |
| `TermOfServiceScreen` | Term of Service |
| `OtherContactsScreen` | Church, Parents, Emergency, Accountability |
| `GuidelinesScreen` | Personal Conduct, Dress Code, then the thank-you overlay |
| `PreparationDocumentScreen` | Background check, or Safeguarding certificate |
| `FlightItineraryScreen` | Flights |
| `TeamTrainingScreen` | Team Training |
| `GuidelinesFaithScreen` | Guidelines & Faith |
| `VisionValuesScreen` | Vision & Values |
| `OrientationInfoScreen` | Orientation grid and one dialog per card |
| `PracticalInfoScreen` | Practical grid and one dialog per card |
| `GaliniRulesScreen` | Galini grid and one dialog per card |
| `OrgChartScreen` | Org Chart |
| `VolunteerInfoScreen` | My Info |
| `GeneralInfoScreen` | Picks one of the four General Info pages, or the local-guidance note |

`ProgressScreen` is the switch that mounts one application form at a time. It is not its own page.
