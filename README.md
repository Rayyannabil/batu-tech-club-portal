# BATU Tech Club Portal

**Web Development I course project (Project 1: University Club Portal)**
Information Technology Department, Faculty of Industrial Technology and Energy, Borg El Arab Technological University.

A website for the IT Department's student club. It has events, news, members, a gallery, event registration, a contact form, and a student login with a personal dashboard.

---

## 1. How the project meets the requirements

| Requirement | Where it is |
| --- | --- |
| **Home page**: club introduction and latest news | `/`: hero section, next-event countdown, stats, committees, latest 3 news articles |
| **Events page**: upcoming events, dates and locations | `/events`: upcoming/past tabs, category filter, search. Each event also has its own details page `/events/[id]` |
| **Members page** | `/members`: executive board and committee members, search, committee filter, profile pop-up |
| **Registration page**: form with a success message | `/register`: validated form. On success it shows a reference code, e.g. `BTC-7F3K2Q` |
| At least 10 distinct pages | 15 page types (see the list below), which build into 28 HTML pages plus a 404 page |
| Clear navigation menu | Sticky header on every page, a slide-in menu on mobile, footer links and breadcrumbs |
| Responsive design | CSS Grid/Flexbox with breakpoints at 1140 / 960 / 720 / 640 / 480 px |
| Forms validate required fields | `src/lib/validation.js` and `src/lib/useForm.js`, used by every form |
| Buttons, links, search and forms work | Search on events, news, members and FAQ. Filters, tabs, modals, lightbox, login, cancel registration |
| Relevant sample data | `src/data/*.js`: 10 events, 6 news articles, 14 members, 15 photos, 8 FAQs |
| Organized, readable code | Folder structure explained below. Every file has one job |
| **Bonus: Firebase (+3)** | Firestore stores registrations, contact messages and newsletter subscriptions. Firebase Authentication handles sign up / sign in |
| **Bonus: Front-end framework (+2)** | Built with **Next.js 16 (React 19)** |

### Pages

| # | Page | URL |
|---|------|-----|
| 1 | Home | `/` |
| 2 | About | `/about` |
| 3 | Events | `/events` |
| 4 | Event details (one per event) | `/events/git-github-essentials`, … |
| 5 | News | `/news` |
| 6 | News article (one per article) | `/news/team-qualifies-ecpc`, … |
| 7 | Members | `/members` |
| 8 | Gallery | `/gallery` |
| 9 | Event registration | `/register` (also `/register?event=<id>`) |
| 10 | Contact | `/contact` |
| 11 | FAQ | `/faq` |
| 12 | Sign in | `/login` |
| 13 | Create account | `/signup` |
| 14 | Student dashboard (protected) | `/dashboard` |
| 15 | 404 Not found | any unknown URL |

### Extra features

- **Light / dark mode** that follows the system setting by default and is remembered.
- Live countdown to the next event. Seats-left counter and capacity bar.
- The dashboard lists your registrations (with reference codes), lets you cancel them, and suggests events.
- Accessibility: semantic HTML, labelled inputs, `aria-*` attributes, keyboard support (Esc, arrow keys in the gallery) and a "skip to content" link.

---

## 2. Running the project

Requirements: **Node.js 20 or newer**.

```bash
git clone https://github.com/Rayyannabil/batu-tech-club-portal.git
cd batu-tech-club-portal
npm install
# put .env.local here (ask the team lead for it; see section 3)
npm run dev        # open http://localhost:3000
```

Other commands:

```bash
npm run build      # builds the static site into the "out" folder
npm run start      # serves the "out" folder locally to test the build
npm run format     # auto-formats the code with Prettier
```

---

## 3. Firebase setup (bonus marks)

The project is connected to the Firebase project **`batu-tech-club-portal`** (owner: rayyannabil170@gmail.com):

| Service | Used for |
| --- | --- |
| **Authentication** (Email/Password) | Sign up / sign in / dashboard |
| **Cloud Firestore** (europe-west1) | `registrations`, `messages`, `subscribers` collections |
| **Security rules** | [`firestore.rules`](./firestore.rules), deployed |

- Console: <https://console.firebase.google.com/project/batu-tech-club-portal/overview>
- The web config lives in **`.env.local`**. It is git-ignored, so give your teammates a copy, or have them run `firebase apps:sdkconfig WEB` and fill in `.env.example`.
- After changing `firestore.rules`, publish it with:

  ```bash
  firebase deploy --only firestore:rules
  ```

  `firebase.json` and `.firebaserc` already point to the project.

**Demo mode:** if `.env.local` is missing or empty, the site falls back to saving accounts and form submissions in the browser's `localStorage`, and a blue notice shows on forms. Use it to demo offline.

**Viewing data during the discussion:** open Firestore → Data in the console to show new registrations and messages arriving, and Authentication → Users to show accounts created from the sign-up page.

> Firebase web config values are not secret. They identify the project, and the **security rules** decide what users may read or write.

**Deployment note:** when the site is on the university server, add its domain under **Authentication → Settings → Authorized domains**, or sign-in will be blocked.

---

## 4. Project structure

```
club-portal/
├── public/
│   ├── images/              # photos used by events, news and the gallery (.webp)
│   └── logo.svg             # club logo
├── src/
│   ├── app/                 # one folder per page (Next.js App Router)
│   │   ├── layout.js        # root layout: <html>, fonts, header, footer, providers
│   │   ├── page.js          # "/" route -> renders HomeView.js
│   │   ├── HomeView.js
│   │   ├── events/
│   │   │   ├── page.js      # "/events" route
│   │   │   ├── EventsView.js
│   │   │   └── [id]/        # dynamic route "/events/<id>"
│   │   ├── register/ contact/ members/ news/ gallery/ about/ faq/
│   │   ├── login/ signup/ dashboard/
│   │   └── not-found.js     # 404 page
│   ├── components/
│   │   ├── layout/          # Header, UserMenu, Footer, PageHero (banner + breadcrumbs)
│   │   ├── ui/              # reusable pieces: cards, FormField, Modal, SearchInput, …
│   │   ├── auth/            # AuthLayout shared by login & signup
│   │   └── providers/       # React contexts: Language, Theme, Auth
│   ├── data/                # sample content + strings.js (all interface text)
│   ├── lib/
│   │   ├── firebase.js      # Firebase initialisation from .env.local
│   │   ├── auth.js          # sign up / sign in / sign out (Firebase or demo mode)
│   │   ├── db.js            # save/load registrations, messages, subscribers
│   │   ├── validation.js    # validation rules (required, email, phone, …)
│   │   ├── useForm.js       # form state + validation hook used by every form
│   │   ├── events.js        # helpers: upcoming/past events, seats left
│   │   ├── navigation.js    # menu links, active-link helper, safe redirects
│   │   ├── preferences.js   # saved light/dark theme
│   │   ├── text.js          # t(), formatDate(), formatNumber()
│   │   ├── hooks.js         # useHydrated / useNow
│   │   └── utils.js         # small helpers (asset paths, initials, search normalising)
│   └── styles/
│       ├── tokens.css       # colours, radius, shadows (+ dark theme)
│       ├── base.css         # reset, typography, grid helpers
│       ├── layout.css       # header, mobile menu, footer, page hero, sections
│       ├── components.css   # buttons, cards, forms, badges, modal, table, …
│       └── pages.css        # styles for specific pages
├── firestore.rules          # Firestore security rules
├── firebase.json / .firebaserc  # Firebase CLI config (project + rules file)
├── .env.local               # Firebase web config (git-ignored)
├── .env.example             # template for Firebase config
└── next.config.mjs          # static export configuration
```

Each page has two files:

- `page.js` is a small **server component**. It sets the page `<title>` and, for dynamic routes, lists every event or article to pre-build.
- `XxxView.js` is the **client component** (`"use client"`) with the UI and interactivity: state, events and forms.

---

## 5. How the main parts work (for the discussion)

### Interface text
- All labels, buttons and messages live in one file: `src/data/strings.js`.
- Components read them with `t()` from `src/lib/text.js`:
  - `t("nav.home")` returns `"Home"`.
  - `t("common.seatsLeft", { n: 5 })` returns `"5 seats left"` (fills in `{n}`).
- `formatDate()` and `formatNumber()` in the same file format dates in Egypt's time zone.

### Forms and validation
Every form uses the same pattern:

```js
const schema = { email: [required(), email()], phone: [required(), phone()] };
const form = useForm({ email: "", phone: "" }, schema);

<form onSubmit={form.handleSubmit(async (values) => { /* save */ })} noValidate>
  <FormField label="Email" name="email" error={form.errors.email} required>
    <input type="email" {...form.field("email")} />
  </FormField>
</form>
```

- Errors appear when a field loses focus, or for all fields when you press submit. After that they update while you type.
- On submit, the first invalid field gets focus.
- `noValidate` turns off the browser's own pop-ups so the styled messages are used instead.

### Saving data (Firebase or demo mode)
Pages never talk to Firebase directly. They call functions in `src/lib/db.js` and `src/lib/auth.js`. Each function checks `isFirebaseEnabled`:
- **true**: uses Firestore / Firebase Auth.
- **false**: uses `localStorage` instead.

A registration's document id is `<eventId>__<email>`, and the rules forbid overwriting a document, so one email can't register twice for the same event.

### Protected dashboard
`/dashboard` reads the user from `useAuth()`. If nobody is signed in, it redirects to `/login?next=/dashboard`, and after signing in the user comes back.

### Search and filters
Search pages filter the data arrays with `Array.filter()`. They compare lower-cased text (`normalize()` in `utils.js`), and the results update live as you type.

---

## 6. Changing content

| To change… | Edit |
| --- | --- |
| Events | `src/data/events.js` (dates in ISO format; upcoming/past is decided automatically) |
| News | `src/data/news.js` |
| Members | `src/data/members.js` (replace with your team!) |
| Photos | add `.webp`/`.jpg` files to `public/images` and reference them in `src/data/gallery.js` |
| Interface text | `src/data/strings.js` |
| Colours | `src/styles/tokens.css` (`--primary`, `--accent`, …) |

---

## 7. Deployment (later)

`npm run build` produces a fully static site in `out/`: plain HTML, CSS and JS that any web server can host (Apache, Nginx, IIS…). Upload the **contents** of `out/` to the server.

If the site will be served from a sub-folder (e.g. `https://server/team5/`), set `NEXT_PUBLIC_BASE_PATH=/team5` in `.env.local` **before** building. If Firebase is used, add the server's domain under **Firebase → Authentication → Settings → Authorized domains**.

---

## Credits

Photos from [Unsplash](https://unsplash.com) (free licence). Icons from [Lucide](https://lucide.dev). Font: Figtree (Google Fonts). The design takes its colours and style from the BATU student portal.
