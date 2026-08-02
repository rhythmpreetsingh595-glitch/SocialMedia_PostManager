# Redux Toolkit Lab — Posts & Platforms

A small React + Redux Toolkit app demonstrating:

- `createSlice` / `createAsyncThunk` for async data flows (pending/fulfilled/rejected)
- `createEntityAdapter` for normalized state
- Memoized derived-state selectors with `createSelector` (Reselect)
- A mock API (`src/api/mockApi.js`) that simulates network latency

## Prerequisites

- [Node.js](https://nodejs.org) 18 or newer (includes npm)

## Run locally

```bash
git clone <this-repo-url>
cd redux-lab
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

No API keys, environment variables, or backend server are needed — the
app talks to a mock API that runs entirely in the browser
(`src/api/mockApi.js`), so it works the same for anyone who clones it.

## Build for production

```bash
npm run build
npm run preview   # optional: preview the production build locally
```

The production build is written to `dist/`.

## Deploy to Netlify

This repo already includes a `netlify.toml`:

```toml
[build]
  command = "npm run build"
  publish = "dist"
```

Steps:

1. Push this project to a GitHub repository.
2. In Netlify: **Add new site → Import an existing project** → pick the repo.
3. Netlify will detect `netlify.toml` and use the build command / publish
   directory automatically — you can leave the defaults as-is and click **Deploy**.

## Project structure

```
src/
  api/mockApi.js              mock backend (simulated latency)
  app/store.js                Redux store setup
  features/
    posts/postsSlice.js       posts CRUD + async thunks (normalized)
    posts/postsSelectors.js   memoized derived-state selectors
    platforms/platformsSlice.js  platforms + active filter
  components/                 PostForm, PostList, PostItem, PlatformFilter, StatsPanel
```
