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

_TODO (your own words): what was easier and what was harder compared to the vanilla JS version._

Most of the state lives in `App.jsx`. The search box text (`query`), the term that was actually searched (`searchTerm`), the results, and the loading/error status are all kept there because more than one component needs them. `SearchForm` changes the query, `ResultsSummary` shows the term and the count, and `GalleryPage` decides what message or list to show. If that state lived inside `SearchForm`, the other components couldn't see it, so I lifted it up to the closest parent they all share. State that only one component cares about stays local. Each `ShowCard` keeps its own cast and loading status, and `ShowDetail` keeps the show and cast for the ID in the URL. That way one card failing to load its cast doesn't affect the rest of the page.

## AI use

I used Claude (an AI assistant) in VS Code to simplify `App.jsx`. It removed the separate `handleSearch` function, moved the empty-search check into the `useEffect`, and shortened the comments. I read through the changes and tested the app to make sure searching, empty searches, and the detail pages still worked.

## Credits

TV data from [TVmaze](https://www.tvmaze.com), licensed under CC BY-SA.
