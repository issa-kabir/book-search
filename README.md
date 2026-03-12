# 📚 Book Search

A fast, accessible book search app built with React 19, TypeScript, and Redux Toolkit. Search millions of books via the [Open Library API](https://openlibrary.org/developers/api) with debounced queries and a live dropdown of results.

## Features

- **Live search** with 350 ms debounce — no unnecessary API calls while typing
- **Dropdown results panel** showing up to 20 books per query
- **Book cards** with cover image, title, author(s), first published year, edition count, and Amazon link
- **Skeleton loading** state while results are fetching
- **Error state** handling for failed API requests
- **Keyboard accessible** — auto-focuses input on mount, Escape closes the dropdown, Enter re-opens it
- **Click outside** closes the dropdown
- **Clear button** clears the query and returns focus to the input
- **Styled-components** theming with a consistent design token system

## Tech Stack

| Layer | Library |
|---|---|
| Framework | React 19 |
| Language | TypeScript 5.9 |
| Build tool | Vite 7 |
| State management | Redux Toolkit 2 + React-Redux 9 |
| Data fetching | RTK Query (`createApi`) |
| Styling | styled-components 6 |
| Linting | ESLint 9 + typescript-eslint 8 |
| Testing | Vitest 4 + Testing Library + happy-dom |

## Project Structure

```
src/
├── components/
│   ├── BookCard/          # Individual book result card
│   ├── SearchBar/         # Search input, clear button, dropdown shell
│   ├── SearchResults/     # Results list rendered inside the dropdown
│   └── SkeletonResults/   # Placeholder cards shown while loading
├── hooks/
│   ├── useAppStore.ts     # Typed useDispatch / useSelector wrappers
│   └── useDebounce.ts     # Generic debounce hook
├── store/
│   ├── booksApi.ts        # RTK Query endpoint — Open Library /search.json
│   ├── searchSlice.ts     # Redux slice: query + debouncedQuery state
│   └── index.ts           # Store configuration
├── theme.ts               # Design tokens (colours, spacing, shadows, etc.)
├── GlobalStyle.ts         # Global CSS reset via styled-components
├── types.ts               # OpenLibraryDoc / OpenLibrarySearchResponse types
└── App.tsx                # Root component — wires debounce, RTK Query, SearchBar
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Install & run

```bash
npm install         # install all the dependencies
npm run dev         # Run the application locally
npm test            # Run all unit tests once
```

The app will be available at `http://localhost:5173`.

## Testing

Tests live alongside each file as `*.test.ts(x)` and cover every layer of the app:

| File | What is tested |
|---|---|
| `App.test.tsx` | Root component — debounce gating, `hasQuery` prop |
| `SearchBar/SearchBar.test.tsx` | Input, clear button, dropdown open/close, keyboard |
| `SearchResults/SearchResults.test.tsx` | Loading, error, empty, and results states |
| `SkeletonResults/SkeletonResults.test.tsx` | Row count, staggered animation delays |
| `BookCard/BookCard.test.tsx` | Cover, meta, Amazon link, fallback states |
| `store/searchSlice.test.ts` | Reducer actions and initial state |
| `store/booksApi.test.ts` | URL construction, field list, response parsing |
| `hooks/useAppStore.test.tsx` | Typed dispatch and selector hooks |
| `hooks/useDebounce.test.ts` | Timing, debounce reset, generic types |

## How Search Works

1. User types in the search input.
2. `SearchBar` dispatches `setQuery(value)` to the Redux store on every keystroke and opens the dropdown.
3. `App` reads `query` from the store and passes it through `useDebounce` (350 ms delay).
4. Once the debounced value reaches 3+ characters, `useSearchBooksQuery` fires a request to `https://openlibrary.org/search.json`.
5. RTK Query caches the response for 5 minutes (`keepUnusedDataFor: 300`).
6. Results are passed down as props to `SearchBar → SearchResults → BookCard`.

## API

Books are fetched from the Open Library public API — no API key required.

```
GET https://openlibrary.org/search.json?q=<term>&limit=20&fields=key,title,author_name,first_publish_year,cover_i,edition_count,isbn,publisher,subject
```

Cover images are resolved from:
```
https://covers.openlibrary.org/b/id/<cover_i>-M.jpg
```
