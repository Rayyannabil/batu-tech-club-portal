# Discussion Script: BATU Tech Club Portal (10 minutes, 3 speakers)

> **Speaker A (lead)**: architecture, Firebase, login and dashboard
> **Speaker B**: pages, HTML/CSS, responsive design, navigation
> **Speaker C**: JavaScript logic: forms, validation, search and filters
>
> Each person must know **their part well** and **the 30-second summary of everyone's part**.

---

## 0. Before the discussion (5 minutes of setup)

```bash
cd /mnt/workspace/club-portal
export PATH=$HOME/.local/opt/node/bin:$PATH   # only if `node` isn't found
npm run dev                                    # open http://localhost:3000
```

- Open **2 browser tabs**: the website, and the Firebase Console → Firestore → Data (`batu-tech-club-portal`).
- Open the project in VS Code with the `src/` folder expanded.
- Have phone mode ready: DevTools (`F12`) → device toolbar (`Ctrl+Shift+M`).
- Sign out of the site first so you can show sign-up live.

---

## 1. Timeline (10 minutes)

| Time | Who | What |
|---|---|---|
| 0:00–1:00 | **A** | Intro + tech stack |
| 1:00–4:00 | **B** | Pages tour + navigation + responsive demo |
| 4:00–7:00 | **C** | Search, filters, registration form + validation |
| 7:00–9:00 | **A** | Firebase: sign up → register → show data in Firestore → dashboard |
| 9:00–10:00 | **A** | Code structure + wrap-up ("ready for questions") |

---

## 2. What to say

### A: Intro (1 min)
> "Our project is **Project 1: University Club Portal**, for the BATU Tech Club of the IT Department.
> It's built with **Next.js 16**, which is a **React** framework, so that's the front-end framework bonus. We use **Firebase** for the Firebase bonus: **Authentication** for login and **Firestore** to store form submissions.
> The site has **15 page types**, which build into **28 HTML pages** plus a 404 page. It's fully responsive and has dark mode.
> Next.js builds it into **plain static HTML/CSS/JS files** in an `out/` folder, so it can be uploaded to any web server, including the university server."

### B: Pages, navigation, responsive (3 min)
Click through while talking:
1. **Home**: "The hero section, a **live countdown** to the next event, statistics, committees, and the **latest 3 news articles**." *(this is the required "intro + latest news")*
2. **Events**: "Upcoming / Past tabs, category filters and search. Each card shows the date, location and seats left." Click a card → **Event details**: "agenda, speaker, capacity bar, and a **Register now** button."
3. **Members**: "Executive board and committee members. Click **View profile** to open a pop-up (a modal)."
4. **Gallery**: click a photo → "a lightbox with next/previous and keyboard arrows."
5. Quickly show **About, News, FAQ, Contact**.
6. **Responsive**: press `Ctrl+Shift+M`, choose iPhone →
   > "Below 1140px the menu becomes a **hamburger** that opens a side drawer. The grids go from 3 columns → 2 → 1 using **CSS Grid + media queries**. On the dashboard, the table turns into stacked cards on small screens."
7. Toggle **dark mode** (moon icon): "All colours are **CSS variables** in `tokens.css`; dark mode just overrides them."

### C: JavaScript features (3 min)
1. **Search**: on Events, type `hack` → results update live.
   > "We keep the search text in **React state** (`useState`). Every keystroke re-renders, and we `filter()` the events array by title and location. The category chips are a second filter."
2. **Registration form**: open `/register`, click **Confirm** with empty fields.
   > "Every required field shows an error. The phone must be an Egyptian number like `010xxxxxxxx`, the student ID must be 6–14 digits, and the email format is checked. The cursor jumps to the first wrong field."
3. Fill it correctly → **success message + reference code** (`BTC-XXXXXX`).
   > "That's the required success message. Submitting the same email for the same event again is rejected as a duplicate."
4. Quickly show the **Contact** form and the **newsletter** in the footer: same validation system.

### A: Firebase demo (2 min)
1. **Create account** → you're redirected to the **Dashboard**.
2. Register for an event → switch to the **Firestore tab** → refresh → "the document appears in `registrations`."
3. Back to the Dashboard → "the registration shows with its reference code. I can **cancel** it, which deletes the document."
4. Firebase Console → **Authentication → Users** → "the new account."
5. Sign out → try opening `/dashboard` → "it redirects to login because it's a **protected page**."

### A: Code structure + wrap-up (1 min)
Show VS Code:
> "`src/app/` has one folder per page. That's Next.js routing: the folder name is the URL.
> `src/components/` holds reusable pieces like cards, the header and form fields.
> `src/data/` holds the sample data and all interface text.
> `src/lib/` holds the logic: Firebase, auth, the database functions and validation.
> `src/styles/` holds the CSS, split into tokens, base, layout, components and pages.
> We're ready for questions."

---

## 3. How the code works (everyone should know this)

### Folder → URL (Next.js App Router)
`src/app/events/page.js` → `/events`. `src/app/events/[id]/page.js` → `/events/cyber-ctf` (a **dynamic route**; `generateStaticParams()` builds one page per event).

### Two files per page
- `page.js`: a **Server Component**. It sets the page `<title>` (`metadata`) and renders the View.
- `XxxView.js`: starts with `"use client"`. A **Client Component** that can use `useState`, `useEffect` and click handlers.

### Data flow
`src/data/events.js` (an array of objects) → imported into the page → `.filter()` / `.map()` → rendered as `<EventCard event={...} />` (passed as **props**).

### Text
All labels are in `src/data/strings.js`. Components call `t("nav.home")` from `src/lib/text.js`. `t("common.seatsLeft", { n: 5 })` replaces `{n}` → "5 seats left".

### Forms (`src/lib/useForm.js` + `src/lib/validation.js`)
```js
const schema = { email: [required(), email()], phone: [required(), phone()] };
const form = useForm(initialValues, schema);
<input {...form.field("email")} />          // gives value, onChange, onBlur
<form onSubmit={form.handleSubmit(save)} noValidate>
```
- Each rule returns `null` (OK) or an error key such as `"validation.email"`.
- `handleSubmit` calls `preventDefault()` → validates all fields → if there are errors, focuses the first one; otherwise it calls `save`.
- `noValidate` turns off the browser's default pop-ups so our own styled messages show instead.

### Firebase (`src/lib/firebase.js`, `auth.js`, `db.js`)
- The config comes from `.env.local` (`NEXT_PUBLIC_FIREBASE_*`).
- `isFirebaseEnabled` is true when the config exists. Otherwise the site runs in **demo mode** using `localStorage`.
- `createRegistration()` → `setDoc(doc(db, "registrations", "<eventId>__<email>"), data)`.
- **Duplicate prevention:** the document id is the event plus the email, and the security rules allow **create** but not **update**. Writing the same id twice is denied, so we show "already registered".
- `sendMessage()` → `addDoc(collection(db, "messages"), ...)` (auto id).
- Auth: `createUserWithEmailAndPassword`, `signInWithEmailAndPassword`, `onAuthStateChanged`.

### Login state (`AuthProvider.js`)
A **React Context** holds `user`. Any component calls `useAuth()` to get the user and the `signIn`/`signOut` functions. The dashboard checks `if (!loading && !user) router.replace("/login?next=/dashboard")`.

### Security rules (`firestore.rules`)
- `registrations`: anyone can **create** (with field checks). Only the owner (`resource.data.uid == request.auth.uid`) can **read or delete**. **Update** is never allowed.
- `messages` / `subscribers`: create only; nobody can read them from the website.

### CSS
- `tokens.css`: CSS variables (`--primary: #118779`) plus dark-theme overrides under `[data-theme="dark"]`.
- Layout uses **Flexbox** (rows: header, toolbars) and **Grid** (`.grid-3` cards).
- Breakpoints: `1140px` (nav → hamburger), `960px` (sidebars stack), `720px` (table → cards), `640px` (1 column).

---

## 4. Live modifications they may ask for (practise each once!)

| Request | Where | What to change |
|---|---|---|
| "Change the main colour" | `src/styles/tokens.css` | `--primary: #118779;` → e.g. `#1d4ed8`. Also change `--gradient` |
| "Add a new event" | `src/data/events.js` | Copy one `{ ... }` object, change `id`, `title`, `start`/`end` (future date), `location`. Its details page is generated automatically |
| "Add a member" | `src/data/members.js` | Copy an object, change `id`, `name`, `role`, `committee` (`web`/`ai`/`cyber`/`embedded`/`media`/`pr`) |
| "Change a button/label text" | `src/data/strings.js` | e.g. `register: "Register"` under `nav` |
| "Make name need 5 letters" | `RegisterView.js` → `schema` | `fullName: [required(), minLength(5)]` |
| "Make Notes required" | `RegisterView.js` | `notes: [required(), maxLength(500)]` and add `required` to its `<FormField>` |
| "Add a new field (e.g. Faculty)" | `RegisterView.js` | ① add `faculty: ""` to `emptyForm` ② add `faculty: [required()]` to `schema` ③ copy a `<FormField>` block with `name="faculty"` ④ add `faculty: values.faculty` inside the `createRegistration({...})` call |
| "Add a page to the menu" | ① create `src/app/sponsors/page.js` ② `src/lib/navigation.js` → add `{ href: "/sponsors", key: "sponsors" }` to `mainNav` ③ `strings.js` → add `sponsors: "Sponsors"` under `nav` | |
| "Show 4 cards per row" | the View file | `className="grid grid-3"` → `grid grid-4` |
| "Change the mobile breakpoint" | `src/styles/layout.css` | `@media (max-width: 1140px)` |
| "Search members by bio too" | `MembersView.js` | add `member.bio` to the `[member.name, member.role, ...]` array |

Minimal new page:
```js
// src/app/sponsors/page.js
import PageHero from "@/components/layout/PageHero";
export const metadata = { title: "Sponsors" };
export default function SponsorsPage() {
  return <PageHero title="Sponsors" subtitle="Companies that support us" crumbs={[{ label: "Sponsors" }]} />;
}
```

---

## 5. "Find and fix the error": common bugs

| What you see | Cause | Fix |
|---|---|---|
| Red screen: *"useState only works in Client Components"* | `"use client"` is missing at the top of the file | Add `"use client";` as the first line |
| *"X is not defined"* | Missing import | Add the `import` line (copy it from a similar file) |
| A label shows something like `nav.hoome` | Typo in the `t()` key | Fix the key to match `strings.js` |
| *"Module not found: @/components/..."* | Wrong path or file name (case-sensitive) | Fix the path |
| Event page shows 404 | The `id` in the URL doesn't match `events.js` | Fix the id |
| Event appears under "Past" | Its `end` date is in the past | Use a future date |
| Blue "Demo mode" notice appears | `.env.local` is missing | Copy `.env.local`, then restart `npm run dev` |
| Style not applied | Wrong `className` or a CSS typo | Compare with the CSS file |
| Warning *"Each child in a list should have a unique key"* | A `.map()` without `key` | Add `key={item.id}` |
| Form submits without checking | `schema` entry missing for that field | Add the rule to `schema` |

Debug tip: open DevTools → **Console**. The error message shows the file name and line number.

---

## 6. Question bank (short answers)

**General / framework**
- **Why Next.js?** It's a React framework that gives us file-based routing, builds every page as static HTML (fast and works on any server), and is widely used in industry.
- **What is React?** A JavaScript library for building UIs from **components**: reusable functions that return JSX (HTML-like syntax).
- **What is JSX?** HTML-like syntax inside JavaScript. It's compiled to `React.createElement` calls. We write `className` instead of `class`.
- **Props vs state?** Props are inputs passed from the parent (read-only). State is data a component owns and changes with `useState`; changing it re-renders the component.
- **What is a hook?** A function starting with `use` that adds React features: `useState`, `useEffect`, `useContext`, and our own `useForm` and `useAuth`.
- **What does `useEffect` do?** It runs code after rendering, for things like timers, listeners and loading data. The returned function cleans up (for example, the countdown calls `clearInterval`).
- **Server vs Client component?** Server components render at build time (no interactivity). Client components (`"use client"`) run in the browser and can use state and events.
- **What is `key` in lists?** A unique id that lets React track list items efficiently.
- **What is Context?** A way to share data (like the logged-in user) with all components without passing props down manually.

**HTML / CSS**
- **How is it responsive?** CSS Grid + Flexbox + media queries, plus `max-width` containers, `clamp()` font sizes and `img { max-width: 100% }`.
- **Flex vs Grid?** Flex = one direction (a row *or* a column). Grid = two dimensions (rows *and* columns).
- **What are CSS variables?** `--primary: #118779;` defined once and used with `var(--primary)`. Dark mode overrides them.
- **Semantic HTML?** We use `<header>`, `<nav>`, `<main>`, `<article>`, `<footer>`, `<form>`, `<fieldset>`, `<label>`. It's better for accessibility and SEO.
- **Accessibility?** Every input has a `<label>`, errors use `aria-describedby`/`role="alert"`, there's a "skip to content" link, keyboard support, and a native `<dialog>` for modals.

**JavaScript**
- **How does search work?** `query` state → `events.filter(e => normalize(e.title + e.location).includes(normalize(query)))`.
- **How does validation work?** A `schema` maps each field to rule functions. Each rule returns an error or `null`, and the first error is shown under the field.
- **What is `preventDefault()`?** It stops the browser reloading the page on form submit, so JavaScript handles it.
- **Regex for the phone?** `/^01[0125]\d{8}$/`: starts with 01, then 0/1/2/5, then 8 more digits = 11 digits.
- **async/await?** Firebase calls return Promises. `await` waits for the result, and `try/catch` handles errors (we show an error alert).
- **What is localStorage?** Browser key-value storage that survives reloads. We use it for the theme and for demo mode.
- **How does the countdown work?** `setInterval` every second calculates `eventDate - now` and splits it into days/hours/minutes/seconds.
- **How do you know if an event is upcoming?** Compare `new Date(event.end)` with `Date.now()` (in `src/lib/events.js`).

**Firebase**
- **What is Firestore?** A NoSQL cloud database: **collections** of **documents** (JSON-like). Ours: `registrations`, `messages`, `subscribers`.
- **What is Firebase Authentication?** Google's hosted login service. We use email/password, and passwords are hashed by Google (we never store them).
- **Isn't the API key in the code a security risk?** No. The Firebase web config is public by design. Security comes from **Firestore security rules** and Auth.
- **Who can read registrations?** Only the signed-in owner (`uid` matches). Messages can't be read from the site at all, only in the console.
- **How do you prevent double registration?** The document id is `eventId__email`, and the rules forbid overwriting.
- **What if Firebase isn't configured?** Demo mode: the same functions save to `localStorage` instead, so the site still works offline.
- **How is the dashboard protected?** It checks `user` from `useAuth()`. If it's null, it redirects to `/login?next=/dashboard`, and after login you return there.

**Build / deployment**
- **How do you deploy?** `npm run build` → upload the contents of `out/` to the server. If it's in a sub-folder, set `NEXT_PUBLIC_BASE_PATH` first, and add the domain to Firebase Authorized domains.
- **How many pages?** 15 page types: Home, About, Events, Event details, News, Article, Members, Gallery, Register, Contact, FAQ, Login, Sign up, Dashboard, 404.
- **Where does the data come from?** Sample data in `src/data/*.js`. Form submissions and users are in Firebase.
- **Why WebP images?** Smaller than JPG at the same quality, so pages load faster.

---

## 7. Golden rules during the discussion
1. **Don't panic on a question.** Say "Let me show you in the code", then open the file from the tables above.
2. **Use `Ctrl+P` in VS Code** and type the file name (e.g. `RegisterView`) to jump to it instantly.
3. **Use `Ctrl+Shift+F`** to search the whole project for any text you see on screen. That finds the file in 2 seconds.
4. After any edit, **save** and the browser updates automatically (hot reload).
5. If something breaks during an edit: `Ctrl+Z` to undo, save, and it's back.
