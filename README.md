# Vue 3 in 5 Weeks: BookNook

Course materials for five 90-minute Vue 3 classes, based on *Frontend Development Projects with Vue.js 3* (Packt). Students build **BookNook**, a personal reading list that grows from one component into a routed app with shared state.

The [curriculum](BookNook_Vue_5-week_curriculum.md) contains the live-coding steps and code. The slides are in [Presentations](Presentations).

## The app

BookNook keeps track of the books you want to read, are reading and have read. By the end of the course it has:

- **My shelf:** add books, search and filter them, see live counts, and mark them all read at once.
- **Discover:** search the [Open Library](https://openlibrary.org) catalogue and add a book with one click.
- **Book pages:** details, status and your own notes for every book.
- A shelf saved in the browser (`localStorage`), so it is still there after a reload.

The books come from three places, one more each time the app grows:

1. **Week 1:** three books written into the code.
2. **Week 2:** 10 starter books in `public/books.json`, loaded with `fetch`.
3. **Week 4:** the free [Open Library Search API](https://openlibrary.org/dev/docs/api/search), which needs no key, plus covers from the [Covers API](https://openlibrary.org/dev/docs/api/covers).

## Weekly plan

| Week | Book chapters | Topics | What BookNook gains |
| --- | --- | --- | --- |
| 1 | Ch1 Starting Your First Vue Project | Vite project, `data()`, interpolation, directives, `v-model`, `v-for`, methods, scoped styles | One component: add a book, mark it read, remove it |
| 2 | Ch2 Working with Data | Computed properties, watchers, async methods | Search, status filter, stats, "mark all read", saving to `localStorage`, seed data from `books.json` |
| 3 | Ch4 Nesting Components + Ch5 The Composition API | Props, events, slots, template refs, component `v-model`, `<script setup>`, composables | A form, filters, list and cards, with shelf and search logic in `useBooks()` and `useSearch()` |
| 4 | Ch6 Global Component Composition + Ch7 Routing | Plugins, provide/inject, global and dynamic components, Vue Router, dynamic and nested routes, lazy loading | Open Library search through an API plugin, grid/list switcher, then My shelf, Discover, book pages with Overview and Notes tabs, 404 |
| 5 | Ch9 The State of Vue + Ch10 State Management | Shared reactive state, Pinia stores, route guards | A shared shelf store, a store for Discover results and a guard for missing books |

## Repository structure

```
week-1/ … week-5/      the finished app at the end of each class
Presentations/         slides for every week (weeks 4 and 5 open in a browser)
BookNook_Vue_5-week_curriculum.md   full curriculum with every coding step
```

Each `week-N` folder is the finished checkpoint for that class. Start the next class from the previous checkpoint. For example, use `week-1/` to begin Week 2 and `week-2/` to demo the finished exercise.

## Running a week

Use [Node.js](https://nodejs.org) 22.18+ on the 22.x line, or 24.12+. [VS Code](https://code.visualstudio.com) with the **Vue (Official)** extension is recommended. Each week includes the Vue DevTools Vite plugin for optional debugging.

```sh
cd week-3
npm install
npm run dev
```

Then open http://localhost:5173.

## Versions

The snapshots use Vue 3.5 and Vite 8. Week 4 introduces Vue Router and Week 5 introduces Pinia. See each week's `package.json` for its dependency ranges.
