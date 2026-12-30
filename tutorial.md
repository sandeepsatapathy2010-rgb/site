# A Beginner's Tutorial: Building This Professional Website

This tutorial walks through the website in this folder: a personal site for **Sandeep Satapathy**, Senior Manager of Cloud Operations at ServiceNow. It includes About, Career Journey, Portfolio, and an AI **digital twin** that can answer questions about the career record.

You do not need prior frontend experience. The goal is to understand **what was built**, **which tools were used**, **how the pieces fit together**, and **how the important code works**.

---

## Table of contents

1. [What this project is](#1-what-this-project-is)
2. [Technology summary](#2-technology-summary)
3. [How to run the site](#3-how-to-run-the-site)
4. [High-level walkthrough](#4-high-level-walkthrough)
5. [Project map](#5-project-map)
6. [Detailed code review](#6-detailed-code-review)
7. [How a page request travels](#7-how-a-page-request-travels)
8. [Self-review: five ways the code could be improved](#8-self-review-five-ways-the-code-could-be-improved)
9. [Glossary](#9-glossary)

---

## 1. What this project is

This is a **frontend website**: the part of a product that people see and click in a browser.

It was built from a LinkedIn profile (`linkedin.pdf`) and turned into a multi-page Next.js app with a dark, high-contrast design. The brief was “enterprise meets edgy”: serious career content, sharp typography, and a lime accent.

The site currently has these pages:

| URL | What the visitor sees |
| --- | --- |
| `/` | Home: name, summary, stats, journey preview, portfolio preview, contact |
| `/about` | Full profile, focus areas, skills, certifications, languages, education |
| `/journey` | Full career timeline from 2010 to the present |
| `/portfolio` | Four reserved case-study cards for future work |
| `/portfolio/[slug]` | One reserved case-study page, for example `/portfolio/database-reliability` |
| `/twin` | Chat with a digital twin grounded in the career record |
| any unknown URL | A 404 page |

There is also a small backend route:

| URL | What it does |
| --- | --- |
| `/api/chat` | Receives chat messages, calls OpenRouter, streams the twin's answer back |

---

## 2. Technology summary

Think of the stack as layers. Each layer has one job.

### The browser languages

- **HTML** describes structure: headings, paragraphs, links, buttons, forms.
- **CSS** describes appearance: color, spacing, type size, layout.
- **JavaScript** describes behavior: menus opening, clocks ticking, chat messages arriving.

This project rarely writes raw HTML files. It writes **React components**, which *produce* HTML.

### React

**React** is a JavaScript library for building user interfaces out of reusable pieces called **components**.

A component is a function that returns UI. For example, `Footer` always draws the bottom of every page. `Nav` always draws the top.

React also has **state**: values that can change while the page is open, such as “is the mobile menu open?” or “what messages are in the chat?”

### Next.js

**Next.js** is a framework built on React. It adds:

- **File-based routing**: a file at `app/about/page.tsx` becomes the `/about` page.
- **Layouts**: `app/layout.tsx` wraps every page with the nav and footer.
- **Server and client components**: some code runs on the server, some in the browser.
- **API routes**: `app/api/chat/route.ts` is a backend endpoint inside the same project.
- **A local dev server**: `npm run dev` serves the site at `http://localhost:3000`.

This project uses the **App Router**, which is the `app/` folder convention.

### TypeScript

**TypeScript** is JavaScript plus types. Types catch mistakes early, such as passing a number where a string is expected.

Files ending in `.ts` or `.tsx` are TypeScript. `.tsx` means the file also contains UI markup.

### Tailwind CSS

**Tailwind** is a CSS toolkit. Instead of writing a separate CSS rule for every element, you put utility class names on the element:

```tsx
<p className="mt-6 text-lg leading-8 text-muted">
```

That means: margin-top, large text, relaxed line height, muted color.

The project also has custom CSS in `app/globals.css` for brand colors, buttons, and animations.

### Other tools

| Tool | Role in this project |
| --- | --- |
| **Node.js / npm** | Runs JavaScript outside the browser and installs packages |
| **ESLint** | Checks code for common problems (`npm run lint`) |
| **OpenRouter** | Gateway that sends chat requests to an AI model |
| **openai/gpt-oss-120b** | The model that generates the digital twin's answers |
| **Git** | Version control, if you choose to save the project |

`framer-motion` is listed in `package.json`, but the current UI does not import it. Animation is handled with CSS instead.

---

## 3. How to run the site

You need Node.js installed.

```bash
cd /Users/sanimishra/Downloads/site
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

Useful commands:

```bash
npm run dev     # start the local development server
npm run lint    # check the code
npm run build   # create a production build
npm start       # serve the production build
```

The digital twin needs `OPENROUTER_API_KEY` in `.env` at the project root. That file is secret. `.gitignore` already excludes `.env*`, so the key should not be committed to Git.

---

## 4. High-level walkthrough

Here is the story of the work, in the order a beginner can follow.

### Step 1: Start with the career source

The LinkedIn PDF supplied the facts: name, role, location, jobs, skills, certifications, education, and languages. Those facts were rewritten into structured data in `lib/profile.ts`. Pages do not hard-code the career story in twenty places. They import the data and display it.

### Step 2: Create a Next.js app

The project was scaffolded with Next.js, TypeScript, Tailwind, and the App Router. The default starter page was replaced with the professional site.

### Step 3: Design a visual system

The look is built from a small set of decisions:

- near-black background (`ink`)
- warm off-white text (`bone`)
- lime accent (`lime`)
- Syne for headlines, Outfit for body text, IBM Plex Mono for labels
- a faint grid and noise texture
- sharp buttons rather than rounded “startup” pills

Those decisions live mainly in `app/globals.css` and the font setup in `app/layout.tsx`.

### Step 4: Build shared chrome

Every page needs the same header and footer. `Nav` and `Footer` are shared components. `app/layout.tsx` places them around whatever page is currently open.

### Step 5: Build the content pages

- Home introduces the person and points to deeper pages.
- About expands the profile.
- Journey lists every role as a timeline card.
- Portfolio shows future case studies, each with its own URL.

### Step 6: Add the digital twin

The twin is not a separate AI product. It is:

1. A chat screen in the browser (`TwinChat`)
2. A server route (`/api/chat`) that keeps the API key private
3. A system prompt (`lib/twin.ts`) that tells the model to answer only from the career record

### Step 7: Check that it works

The site was run locally, pages were opened, the chat was asked real questions, lint passed, and a production build succeeded.

---

## 5. Project map

```text
site/
├── app/                      # pages and the chat API
│   ├── layout.tsx            # shared shell: fonts, nav, footer
│   ├── page.tsx              # home page
│   ├── globals.css           # colors, buttons, animations
│   ├── about/page.tsx
│   ├── journey/page.tsx
│   ├── portfolio/page.tsx
│   ├── portfolio/[slug]/page.tsx
│   ├── twin/page.tsx
│   ├── not-found.tsx
│   └── api/chat/route.ts     # server endpoint for the twin
├── components/               # reusable UI pieces
│   ├── Nav.tsx
│   ├── Footer.tsx
│   ├── TwinChat.tsx
│   └── ...
├── lib/                      # data and twin prompt
│   ├── profile.ts
│   └── twin.ts
├── public/                   # static files such as the favicon
├── .env                      # secret API key, not for Git
├── package.json              # dependencies and scripts
└── tutorial.md               # this file
```

A useful mental model:

- `lib/` is **what we know**
- `components/` is **reusable UI**
- `app/` is **pages and server routes**

---

## 6. Detailed code review

This section reads the important files the way a beginner should: first the purpose, then a sample, then what each part means.

### 6.1 `package.json`: the project's shopping list

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint"
  },
  "dependencies": {
    "next": "16.5.3",
    "react": "19.3.1",
    "react-dom": "19.3.1"
  }
}
```

- `scripts` are nicknames for commands. `npm run dev` means “run `next dev`”.
- `dependencies` are packages the site needs to run.
- `devDependencies` (not shown above) are tools used while building, such as TypeScript and ESLint.

### 6.2 `lib/profile.ts`: one source of truth

This file stores the career facts as TypeScript objects and arrays.

```ts
export const profile = {
  name: "Sandeep Satapathy",
  title: "Sr Manager, Cloud Operations",
  company: "ServiceNow",
  location: "San Diego, California",
  email: "sandeep.satapathy2010@gmail.com",
  summary:
    "Cloud operations leader with a database engineering core. ...",
} as const;
```

`export` means other files can import this data.

`as const` tells TypeScript to treat the values as fixed, specific strings rather than generic `string`s. That makes the data safer to reuse.

The journey is an array of roles:

```ts
export const journey = [
  {
    id: "servicenow-srm",
    period: "Mar 2023 — Present",
    year: "2023",
    role: "Sr Manager, Cloud Operations",
    org: "ServiceNow",
    location: "San Diego Metropolitan Area",
    chapter: "Leadership",
    summary: "Leading cloud operations for a global enterprise platform. ...",
    highlights: [
      "Own cloud operations leadership for ServiceNow production environments.",
    ],
  },
  // earlier roles follow
] as const;
```

The navigation list is also data:

```ts
export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/journey", label: "Journey" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/twin", label: "Twin" },
] as const;
```

Because both `Nav` and `Footer` read this same list, adding a page to `nav` updates both places.

**Beginner takeaway:** put content in one file, then let many screens display it. If a job title changes, you edit `profile.ts` once.

### 6.3 `app/layout.tsx`: the frame around every page

```tsx
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${outfit.variable} ${syne.variable} ${ibm.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-ink text-bone">
        <div className="noise" aria-hidden="true" />
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
```

- `children` is the current page. On `/about`, `children` is the About page. On `/twin`, it is the Twin page.
- `Nav` and `Footer` stay put while the middle changes.
- The font variables make Tailwind classes such as `font-display` and `font-mono` work.

The same file also sets the browser tab title:

```tsx
export const metadata: Metadata = {
  title: {
    default: `${profile.name} · ${profile.title}`,
    template: `%s · ${profile.name}`,
  },
  description: profile.summary,
};
```

If a page sets `title: "About"`, the tab becomes `About · Sandeep Satapathy`.

### 6.4 `app/globals.css`: the visual system

Brand colors are CSS variables:

```css
:root {
  --ink: #07080a;
  --bone: #f4efe6;
  --lime: #d6ff3f;
}
```

A variable is a named value. Later, `bg-ink` and `text-lime` can use those names.

The hero name uses `clamp`, which means “choose a size that grows with the screen, but stay between a minimum and a maximum”:

```css
.hero-name {
  font-size: clamp(2.7rem, 13.4vw, 9.4rem);
}
```

Buttons are shared classes, not one-off styles:

```css
.btn-primary {
  display: inline-flex;
  background: var(--lime);
  color: var(--ink);
  text-transform: uppercase;
}
```

The marquee animation duplicates a list of skills and slides it sideways forever:

```css
@keyframes marquee {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}
```

There is also a reduced-motion rule. If the visitor's computer asks for less animation, the marquee and reveal motion stop. That is an accessibility choice.

### 6.5 `components/Nav.tsx`: a client component

Most pages in this project are **Server Components**. They can read data and render HTML on the server.

`Nav` is different. It needs browser features: the current URL, click state, and scroll position. So the file starts with:

```tsx
"use client";
```

That directive means: this component runs in the browser.

It keeps two pieces of state:

```tsx
const [open, setOpen] = useState(false);
const [scrolled, setScrolled] = useState(false);
```

- `open` is whether the mobile menu is expanded.
- `scrolled` is whether the visitor has scrolled down, which adds a solid background to the header.

The active link is computed from the current path:

```tsx
const pathname = usePathname();
const active =
  item.href === "/"
    ? pathname === "/"
    : pathname.startsWith(item.href);
```

On a wide screen, the full link row is visible (`md:flex`). On a small screen, a Menu button appears (`md:hidden`). `md` is Tailwind's medium breakpoint, around tablet width.

When a mobile link is clicked, the menu closes:

```tsx
<Link href={item.href} onClick={() => setOpen(false)}>
  {item.label}
</Link>
```

### 6.6 `app/page.tsx`: the home page

The home page is a Server Component. It imports data and draws sections.

The hero reads from `profile`:

```tsx
<p>{profile.title} at {profile.company}</p>
<h1 className="display-xl hero-name">
  Sandeep
  <br />
  <span className="text-lime">Satapathy</span>
</h1>
```

The stats row is produced with `.map()`, which means “for each item in this list, draw one card”:

```tsx
{profile.stats.map((stat) => (
  <div key={stat.label}>
    <p>{stat.value}</p>
    <p>{stat.label}</p>
  </div>
))}
```

`key` helps React keep track of list items.

The journey preview uses only the first four roles:

```tsx
const featuredJourney = journey.slice(0, 4);
```

Links use Next.js `Link` instead of a plain `<a>` for internal pages. `Link` can navigate without a full browser reload.

```tsx
<Link href="/twin" className="btn-ghost">
  Ask the twin
</Link>
```

### 6.7 Shared page pieces

`PageHero` gives About, Journey, Portfolio, and Twin the same opening pattern: small label, large title, short introduction.

```tsx
<PageHero
  kicker="About"
  title="A leader who still thinks like an engineer."
  lede={profile.summary}
/>
```

`Reveal` wraps content in a small CSS entrance animation. The content stays visible even if the animation does not run. That matters: a previous version hid content until a scroll animation fired, and some pages looked blank.

`LocalClock` is a client component because the current time can only be known in the browser. It starts with the fallback text `San Diego`, then replaces it with Pacific Time after the page loads.

### 6.8 About, Journey, and Portfolio

These pages follow the same recipe:

1. Set a page title in `metadata`
2. Render `PageHero`
3. Map over data from `lib/profile.ts`

Journey example:

```tsx
{journey.map((item, index) => (
  <Reveal key={item.id} delay={index * 0.04}>
    <article>
      <p>{item.period}</p>
      <h2>{item.role}</h2>
      <p>{item.org} · {item.location}</p>
      <p>{item.summary}</p>
    </article>
  </Reveal>
))}
```

Portfolio detail pages use a **dynamic route**. The folder is named `[slug]`, so `/portfolio/database-reliability` fills `slug` with `database-reliability`.

```tsx
const item = portfolio.find((entry) => entry.slug === slug);

if (!item) {
  notFound();
}
```

If someone visits a slug that does not exist, Next.js shows the 404 page.

`generateStaticParams()` tells Next.js which slugs to prebuild:

```tsx
export function generateStaticParams() {
  return portfolio.map((item) => ({ slug: item.slug }));
}
```

### 6.9 The digital twin, from click to answer

This is the most advanced part of the project. Break it into four layers.

#### Layer A: the page

`app/twin/page.tsx` is still a Server Component. It draws the heading, then hands the interactive chat to `TwinChat`.

```tsx
<PageHero
  kicker="Digital twin"
  title="Ask a career twin, grounded in the record."
  lede="This conversation uses Sandeep's professional profile ..."
/>
<TwinChat />
```

#### Layer B: the chat UI

`TwinChat` is a client component because chat is interactive.

It stores:

- `messages`: the conversation so far
- `input`: what the visitor is typing
- `pending`: whether an answer is currently arriving
- `error`: a problem message, if something fails

When the visitor sends a question, the component:

1. Adds the user's message to the screen immediately
2. POSTs the conversation to `/api/chat`
3. Reads the response as a stream of text
4. Appends each chunk to the twin's reply so the answer appears as it is generated

The fetch call looks like this:

```tsx
const response = await fetch("/api/chat", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    messages: nextMessages.filter((message) => message !== welcome),
  }),
});
```

The welcome line is shown in the UI, but it is not sent to the model. The model already receives a stronger system prompt from the server.

Streaming is read like this:

```tsx
const reader = response.body.getReader();
const decoder = new TextDecoder();
let assistant = "";

while (true) {
  const { done, value } = await reader.read();
  if (done) break;
  assistant += decoder.decode(value, { stream: true });
  // update the last assistant message with the text so far
}
```

A stream is useful because the visitor does not have to wait for the entire answer before seeing the first words.

#### Layer C: the server route

`app/api/chat/route.ts` runs only on the server. That is essential. The OpenRouter key must never be shipped to the browser.

The route:

1. Reads `process.env.OPENROUTER_API_KEY`
2. Validates the incoming messages
3. Calls OpenRouter
4. Streams only the visible answer text back to the browser

Key check:

```ts
const apiKey = process.env.OPENROUTER_API_KEY;

if (!apiKey) {
  return Response.json(
    { error: "The digital twin is not configured." },
    { status: 500 },
  );
}
```

The upstream request:

```ts
const upstream = await fetch("https://openrouter.ai/api/v1/chat/completions", {
  method: "POST",
  headers: {
    Authorization: `Bearer ${apiKey}`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    model: "openai/gpt-oss-120b",
    stream: true,
    messages: [
      { role: "system", content: buildTwinSystemPrompt() },
      ...messages,
    ],
  }),
});
```

OpenRouter streams Server-Sent Events. Each event looks roughly like:

```text
data: {"choices":[{"delta":{"content":"I am"}}]}
```

The route parses those lines and forwards only the text chunks. The browser therefore receives a simple text stream, not the raw OpenRouter protocol.

#### Layer D: the system prompt

`lib/twin.ts` builds the instructions that turn a general model into a career twin.

```ts
return `You are the digital twin of ${profile.name}, ${profile.title} at ${profile.company}.

Speak in the first person as Sandeep.
Use only the career record below. Do not invent employers, dates, metrics, products, or achievements.
If a detail is not in the record, say you do not have that information.

Career record:
${JSON.stringify(careerRecord, null, 2)}`;
```

This is called **grounding**. The model is not asked to “know Sandeep” from the public internet. It is given the same career record the website uses, plus rules:

- speak as Sandeep
- do not invent facts
- say when something is unknown
- reply in plain text

That is why a question such as “What is your current role?” can be answered, while “What was your GPA in college?” should be declined: GPA is not in the record.

### 6.10 Why the API key stays on the server

A beginner mistake would be to call OpenRouter directly from `TwinChat`. That would put the secret key in browser JavaScript, where any visitor could copy it.

The safe pattern used here is:

```text
Browser  →  /api/chat  →  OpenRouter
              ↑
         key lives only here
```

The browser knows how to ask *this website* a question. Only the server knows how to ask OpenRouter.

---

## 7. How a page request travels

When you open `http://localhost:3000/journey`:

1. Next.js matches the URL to `app/journey/page.tsx`.
2. `app/layout.tsx` wraps that page with `Nav` and `Footer`.
3. The Journey page imports `journey` from `lib/profile.ts`.
4. React turns the component tree into HTML.
5. CSS from `globals.css` and Tailwind classes styles the page.
6. Client components such as `Nav` become interactive in the browser.

When you send a twin message:

1. `TwinChat` posts JSON to `/api/chat`.
2. The route validates the body.
3. The route adds the system prompt and calls OpenRouter with the secret key.
4. Tokens stream back through the route to the browser.
5. React updates the last assistant bubble as text arrives.

---

## 8. Self-review: five ways the code could be improved

This is a candid review of the current code, not a list of imaginary features.

### 1. Remove unused packages and unused CSS

`framer-motion` is still listed in `package.json`, but no current source file imports it. The reveal animation was rewritten in CSS. Unused dependencies make installs slower and can confuse the next person who reads the project.

`app/globals.css` also still contains unused classes such as `.rule` and `.hairline`.

**Improvement:** uninstall `framer-motion`, delete unused CSS, and keep `package.json` honest.

### 2. Make the chat API safer for a public website

The chat route works locally, but it is trusting. It does not rate-limit visitors, check the request origin, or stop a very long conversation from being expensive. The OpenRouter `HTTP-Referer` header is also hard-coded to `http://localhost:3000`, which will be wrong after deployment.

The stream parser also ignores a leftover partial line in `buffer` after the upstream response ends. Most answers still complete, but the last chunk could theoretically be dropped.

**Improvement:** add rate limiting, set the site URL from an environment variable, and flush any remaining stream buffer before closing.

### 3. Make `TwinChat` more robust and accessible

The chat UI works, but a few details are fragile:

- The welcome message is removed with `message !== welcome`, which depends on object identity.
- New twin replies are not announced through an `aria-live` region, so screen-reader users may miss them.
- If the visitor leaves the page mid-answer, the in-flight request is not aborted.
- On a phone, the suggested prompts sit above the conversation, so the input can feel far away.

**Improvement:** give messages stable IDs, mark the transcript as a live region, abort fetches on unmount, and tighten the mobile layout so the conversation and input stay close together.

### 4. Add automated tests

The project currently relies on manual checking: open a page, click a prompt, read the answer. That found real bugs during development, including blank inner pages and a chat answer that arrived with markdown. Manual checks do not protect the next change.

**Improvement:** add a few tests, for example:

- home, about, journey, portfolio, and twin pages render
- unknown portfolio slugs return 404
- `/api/chat` rejects an empty body
- the twin prompt includes the current role and does not include the API key

### 5. Separate “site content” from “page layout” even more clearly

`lib/profile.ts` is already a good content file, but some display copy still lives inside pages, such as home-page headlines and portfolio placeholder text. The footer year is hard-coded as `2026`. `linkedin.pdf` also sits in the project root; it is useful as a source document, but it is not needed for the website to run.

**Improvement:** move remaining marketing copy into content files, generate the copyright year, and keep source documents such as the LinkedIn PDF out of the public site unless they are meant to be downloaded.

---

## 9. Glossary

| Term | Plain meaning |
| --- | --- |
| **API** | A doorway one program uses to talk to another |
| **API key** | A secret password for that doorway |
| **App Router** | Next.js routing based on folders inside `app/` |
| **Client Component** | A React component that runs in the browser |
| **Component** | A reusable piece of UI |
| **CSS** | The language of visual style |
| **Environment variable** | A setting stored outside the source code, often a secret |
| **Grounding** | Giving a model a trusted fact sheet and telling it not to invent |
| **JSX / TSX** | HTML-like syntax inside JavaScript or TypeScript |
| **Props** | Inputs passed into a component |
| **Route** | A URL path such as `/about` |
| **Server Component** | A React component that can render on the server |
| **State** | Data that can change while the page is open |
| **Stream** | Data that arrives in pieces instead of all at once |
| **TypeScript** | JavaScript with type checking |

---

## Closing

If you remember only four ideas, remember these:

1. **Content lives in `lib/profile.ts`.** Pages display it.
2. **`app/` decides the URL.** A folder with `page.tsx` becomes a page.
3. **Shared UI lives in `components/`.** Nav, footer, and chat are reused or isolated there.
4. **Secrets stay on the server.** The twin's browser UI talks to `/api/chat`; only that route talks to OpenRouter.

From here, a good next exercise is small and concrete: change one sentence in `lib/profile.ts`, reload the site, and watch every page that uses that sentence update together.
