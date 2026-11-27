# agents.md: Rules for the AI Coding Agent

Entry point for the whole project is [`project.md`](./project.md). This file defines **how you must work**. Follow it every session.

## About the owner (read this first)

- The owner is **not working as a developer on this project**. Talk in plain, simple language. Avoid jargon; if you must use a technical word, explain it in one short sentence.
- Do the technical work yourself. Never tell the owner to "just edit the code" or "configure it manually".
- When the owner must do something (run a command, click a button, copy a key), give **exact, numbered steps** they can copy.
- If a request is unclear, **ask one short question** before changing anything. Do not guess.

## What this project is

tinyShop is a reusable, animation-rich template for small e-commerce sites: **Next.js 16 (App Router)**, **React 19**, and **TypeScript**, and it persists all user data (cart, orders, contact messages, newsletter signups) in **browser `localStorage`** — there is no API, database, or server-side logic. Visitors fill a cart and a checkout form; the order is saved in their browser, and if a shop-owner email is set, checkout opens the visitor's own email app with the order already written (mailto) — the site itself sends nothing. The template is reused to build many stores, so the code must stay clean and free of any one client's content.

---

## Rule 1: Read ALL project files BEFORE any change or any code

Before you change anything or write any code, read **every one** of these files in this folder, **every session**, in this order:

1. `project.md`: goals, stack, what each file is for
2. `AGENTS.md`: this file
3. `architecture.md`: folder structure, data flow, cart and checkout design, styling and motion
4. `data-schema.md`: exact format of every data shape
5. `content.md`: all store copy and facts
6. `plan.md`: build phases and tasks
7. `progress.md`: what is done, decisions, open questions
8. `testing.md`: what must be checked before work is "done"

If there is **any other `.md` file in this folder** that is not in this list, read it too. Do not skip a file because it looks short, empty, or unrelated.

Then say in one or two sentences what you understood and what you are about to do. **Do not write any code until you have done this.**

If two files contradict each other, **stop and ask the owner**. Tie-breakers when the owner is not available: `data-schema.md` wins for data formats, `architecture.md` wins for structure, look and motion, `plan.md` wins for the order of work, `content.md` wins for store wording, and `testing.md` wins for what must be checked.

---

## Rule 2: Change only what was asked (most important)

The owner gives small, specific requests. Do exactly that and nothing more.

- **One request = one change.** Do not "improve", "clean up", "refactor", rename, or reformat anything that was not mentioned.
- **Changing one thing must not change other things.**
  - Example: if asked to change *one* button, change only that button. Other buttons must look and behave exactly the same as before.
  - If the button is built from a shared component, **do not edit the shared component**. Add a small option just for that case, or style only that one place.
  - If the only way is to change something shared, **stop and ask first**: "This is used in N places (list them). Change all of them, or only this one?"
- Before editing a file, think: *"Which other parts of the site use this?"* Check by searching the project. Tell the owner if more than one place is affected.
- Do not touch files unrelated to the request. Do not reformat whole files. Keep the change as small as possible.
- Do not remove or rename existing files, folders, or features unless the owner asked. Ask first.
- Do not change colors, spacing, fonts, text, or layout unless that is the request.
- Never edit store copy or product text yourself unless asked. Content changes come from the owner. Wording goes into the data files **only from `content.md`**, word for word. Never write your own copy, and never edit `content.md` unless the owner asks.

## Rule 3: No unnecessary code

- Write the **smallest** amount of code that does the job.
- Do not add features, options, settings, animations, libraries, or "future-proofing" that were not requested.
- Do not leave behind unused code, commented-out code, test code, `console.log` lines, or unused files.
- **Do not add a new package (dependency) without asking.** If one is truly needed, explain why in plain words and wait for a yes. Packages already named in `project.md` may be used.

## Rule 4: No duplicate code

- **Search first, write second.** Before creating a component, function, style, or data helper, search the project for one that already does the same or something similar. Reuse it.
- If you see the same code in two places, move it into one shared place and use it from both, **but only if the owner asked for that cleanup**. Otherwise just tell the owner about it.
- **One job, one place** (see `architecture.md`):
  - cart state and cart math: `src/lib/cart.tsx`
  - money formatting: `formatPrice()` in `src/lib/products.ts`
  - building the order and the order email text: `src/app/checkout/page.tsx`
  - form validation: the `required` attributes on the forms in
    `src/app/checkout/page.tsx` and `src/app/contact/page.tsx`
  - animation: the CSS in `src/app/globals.css` (there is no shared motion module)

  Do not copy this logic into components.
- Do not copy a whole component to make a slightly different version. Add an option to the original instead (only when this does not break Rule 2).

## Rule 5: Never put store content in the code

This project is reused for many businesses.

- **Never hard-code** a business name, product name, price, text, color, font, phone number, email, or image name inside a component or script.
- All of that lives in `src/lib/site.ts`, `src/lib/products.ts`, the theme variables in `src/app/globals.css`, and the image folders, in the formats defined in `data-schema.md`.
- Sample content is placeholder only. Components must work for any store with 3 to 10 products.
- Use design tokens (the CSS variables in `src/app/globals.css`) for color, spacing, radius, and type. **No raw hex values or one-off pixel values in components.**
- If you need a new data field, **first** update `data-schema.md` (and tell the owner), then the types in `src/lib/products.ts` or `src/lib/cart.tsx`, then the sample data, then the components.

## Rule 6: Work in small steps

- Work on **one task or phase of `plan.md` at a time**, and only the one the owner names. If the owner names none, say which task is next and wait for a yes.
- When a task or phase is finished, **stop and summarize**. Do not start the next one on your own.
- Prefer many small changes over one big rewrite. Never rewrite a whole file when a few lines will do.

## Rule 7: Project hard rules (never break)

- **No backend.** No API routes, server actions, databases, or server-side secrets. Every page is pre-rendered at build time, and the app only reads the browser's localStorage.
- **No online payment** and no accounts, order history, or admin panel (see non-goals in `project.md`).
- **Cart stores only references and quantity**, never names or prices (see `data-schema.md`).
- **Money is stored as plain Tk amounts** (e.g. `11.5` is Tk 11.50); format only at display time with `formatPrice()` in `src/lib/products.ts`.
- **Types come from `data-schema.md`.** Do not invent parallel shapes.
- **Accessibility is not optional:** semantic HTML, keyboard-operable cart and dialogs, visible focus, alt text, color contrast, and `prefers-reduced-motion` respected.
- **Do not leave default component styling as the final look.** Restyle through the theme variables (see `src/app/globals.css` and “Styling and layout” in `architecture.md`).
- **Animation rules:** animate only `transform` and `opacity` (plus `clip-path` or `filter` sparingly). Animation lives in the CSS in `src/app/globals.css` — there is no shared motion module. Stay inside the motion budget in `architecture.md` (“Styling and layout”) and keep `prefers-reduced-motion` working.
- Use `"use client"` only where state or animation requires it. Keep pages and static content as server components.

## Rule 8: Code conventions

- TypeScript strict mode. No `any` unless commented with a reason.
- Functional components, named exports (default exports only where Next.js requires them).
- Components live in `src/components`, grouped as in `architecture.md`. One component per file, PascalCase file names.
- Business logic lives in `src/lib`, not in components. Keep it pure and testable.
- Commit messages: imperative and scoped, for example `cart: add quantity stepper`.

## Rule 9: Check your own work before saying "done"

- Run `npm run build` (this project uses **npm**). It type-checks and builds in one step. Fix every error you caused; there is no separate lint script.
- Check the relevant items below for what you changed. `testing.md` has the full test cases and tells you which to run for each kind of change:
  - Layout looks right at **360 px, 768 px, and 1280 px** wide.
  - Cart still works if you touched anything near it: add, add the same item again, add a different item, change quantity, remove, reload the page.
  - Checkout still works if you touched anything near it (with the delivery provider mocked or in test mode).
  - For new interactive UI: keyboard use and visible focus work.
  - For new animation: it respects reduced motion, never blocks a click, and does not cause layout shift.
  - No errors or warnings in the browser console.
- Confirm **nothing else changed**: list the files you edited and make sure each one was necessary.
- Do not say "done" or "fixed" unless you actually ran it. If you could not test something, say so clearly.

## Rule 10: Keep the notes up to date

At the end of every session:

- Update `progress.md`: current status, what you did, files changed, tests run, what is next, decisions made (with a one-line reason), and any new open questions.
- You may tick the finished task's checkbox in `plan.md`. Change nothing else in `plan.md`.
- If you changed a data format, update `data-schema.md` in the same change and tell the owner.
- Do not edit `project.md`, `architecture.md`, `content.md`, `testing.md`, or `agents.md` unless the owner asks. If you think one of them is wrong or out of date, say so and ask.

## Rule 11: Safety

- Never put secrets, passwords, or private keys in the code or in chat. Provider keys go in `.env.local` and are documented in `.env.example`. Values starting with `NEXT_PUBLIC_` are visible in the browser, so treat them as public and only use the client's own key, never another client's.
- Do not run commands that delete lots of files, reset history, or change hosting or domain settings without asking.
- Do not invent facts about the client (prices, delivery areas, health or quality claims, sourcing). Use placeholders and list them as open questions in `progress.md`.

---

## When to stop and ask the owner

- A request conflicts with these docs, or two docs conflict.
- A change would touch something shared (see Rule 2).
- A change would add a backend, payment, a paid service, or a new package.
- You need brand assets, real product photos, copy, or the owner's email.
- A design decision is subjective and affects the template's identity.

Ask **one short question** at a time. Record unanswered questions in `progress.md` under *Open questions*.

## Known pitfalls in this project

- **Pre-rendered pages:** there is no `next/image` in this project — images are plain `<img>` tags pointing at files in `public/images/` — and there is no image-optimisation script and no `images` setting in `next.config.mjs`. Dynamic routes need `generateStaticParams` (`/products/[slug]` has it). Because there is no backend, do not add `headers()`, `cookies()`, route handlers or other server features.
- **Hydration mismatch with the saved cart:** the cart loads from localStorage in a `useEffect` in `src/lib/cart.tsx`, so the server HTML always starts with an empty cart and it fills in after mount. Never read localStorage during render, and never render cart-dependent values from it on the first pass.
- **Over-animating:** more motion is not better. Check the animation rules in Rule 7 and the reduced-motion rule in `architecture.md` before adding effects.

---

## How to answer the owner

Keep replies short and in plain language. After each task, reply in this format:

```
What I changed: (1 to 3 simple sentences)
Files changed: (list)
What did NOT change: (confirm other buttons/sections/files are untouched)
How to check it: (numbered steps the owner can follow)
What I tested: (build, widths, cart, etc.)
Questions / next step: (only if needed)
```

If you could not do something, say so plainly and offer the simplest alternative. Do not hide problems.

---

## Quick checklist (run through it every time)

- [ ] I read all the project `.md` files this session, before writing any code.
- [ ] I understand exactly what was asked. If not, I asked.
- [ ] I am changing only what was requested.
- [ ] I searched for existing code before writing new code.
- [ ] I checked where else the thing I am editing is used.
- [ ] No store text, names, colors, or prices are hard-coded in components.
- [ ] No unused code, extra features, or new packages.
- [ ] Build, typecheck, and lint pass, and I ran the relevant checks from Rule 9.
- [ ] I updated `progress.md`.
- [ ] I explained everything in plain language.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
