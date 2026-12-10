# TV Show Gallery (React)

A React + Vite rebuild of my TV show gallery. It searches the [TVmaze API](https://www.tvmaze.com/api) and shows up to 10 shows as cards, each with its main cast. Clicking a show name opens a detail page at `/shows/:id` with the full cast, status and network.

## How to run

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

## Required React concepts

| # | Concept | Where |
|---|---------|-------|
| 1 | Components and props | `src/components/` (one per file), e.g. `ShowCard.jsx` gets `show` as a prop |
| 2 | Lists and keys | `ShowList.jsx` (`key={show.id}`), `CastList.jsx` (person + character ID) |
| 3 | Conditional rendering | `GalleryPage.jsx` (loading / error / empty / no results / results), `CastList.jsx`, `ShowDetail.jsx` |
| 4 | Controlled form | `SearchForm.jsx` (`value`, `onChange`, `onSubmit` + `preventDefault()`) |
| 5 | State | `App.jsx` (`query`, `searchTerm`, `results`, `status`, `error`) |
| 6 | Effects and fetch | `App.jsx` (default search), `ShowCard.jsx` (cast), `ShowDetail.jsx`; `res.ok` checked in `fetchJson` in `src/utils.js` |
| 7 | Lifted state | `App.jsx` owns the search state; `SearchForm.jsx` edits it and `ResultsSummary.jsx` displays term + count |
| 8 | Routing | `main.jsx` (`BrowserRouter`), `App.jsx` (`Routes`), `ShowCard.jsx` / `ShowDetail.jsx` (`Link`), `ShowDetail.jsx` (`useParams`) |

Helper functions (date formatting, HTML stripping, fallbacks, fetch with 429 handling) are in `src/utils.js`.

## Reflection

_TODO: write 150–200 words: what was easier/harder than the vanilla JS version, and where state lives in the app and why._

## AI use

_TODO: describe how you used an AI tool on this project._

## Credits

TV data from [TVmaze](https://www.tvmaze.com), licensed under CC BY-SA.
