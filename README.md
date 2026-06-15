# Weather App

A production-ready React weather application that displays current conditions and a 5-day forecast for any searched city. Supports multiple weather data providers via an adapter pattern and includes enterprise-grade tooling.

---

## Features

- **City search** — type any city name and fetch live weather data
- **Current weather** — temperature, feels-like, humidity, wind speed, condition icon
- **5-day forecast** — daily min/max temperatures with condition icons
- **Favourites** — save cities to a sidebar list, persisted in `localStorage`
- **Loading / error / empty states** — dedicated UI for every async state
- **React Query DevTools** — visible in development mode (bottom-right corner)

---

## Tech Stack

| Layer           | Library                 |
| --------------- | ----------------------- |
| UI              | React 19 + TypeScript   |
| Build           | Vite 8                  |
| Styling         | Tailwind CSS v3         |
| Server state    | TanStack React Query v5 |
| Forms           | react-hook-form v7      |
| Package manager | pnpm                    |
| Node version    | 22.21 (`.nvmrc`)        |

---

## Getting Started

### Prerequisites

- [nvm](https://github.com/nvm-sh/nvm) (recommended) or Node 22+
- [pnpm](https://pnpm.io) v9+

### Installation

```bash
# Use the correct Node version
nvm use

# Install dependencies (also installs git hooks via the prepare script)
pnpm install

# Copy the env template
cp .env.example .env
```

### Configure `.env`

| Variable                | Required               | Description                                                       |
| ----------------------- | ---------------------- | ----------------------------------------------------------------- |
| `VITE_WEATHER_PROVIDER` | No                     | `owm` (default) or `open-meteo`                                   |
| `VITE_OWM_API_KEY`      | When provider is `owm` | API key from [openweathermap.org](https://openweathermap.org/api) |

Minimal `.env` for the free Open-Meteo provider (no key required):

```env
VITE_WEATHER_PROVIDER=open-meteo
```

Minimal `.env` for OpenWeatherMap:

```env
VITE_WEATHER_PROVIDER=owm
VITE_OWM_API_KEY=your_key_here
```

> **Note:** OWM free-tier keys can take up to 2 hours to activate after registration.

### Run

```bash
pnpm dev        # development server at http://localhost:5173
pnpm build      # TypeScript check + production bundle
pnpm preview    # serve the production build locally
```

---

## Weather Providers

The app implements an **adapter pattern**: every provider exposes the same `WeatherAdapter` interface, so the rest of the codebase is completely provider-agnostic.

```ts
interface WeatherAdapter {
  fetchCurrentWeather(city: string): Promise<CurrentWeather>;
  fetchForecast(city: string): Promise<DailyForecast[]>;
}
```

The active adapter is selected at build time via `VITE_WEATHER_PROVIDER`.

### OpenWeatherMap (`owm`)

- **Requires** `VITE_OWM_API_KEY`
- Endpoints: `/data/2.5/weather` and `/data/2.5/forecast`
- 3-hour forecast slots are grouped into daily summaries (noon slot preferred)
- Icons served from `openweathermap.org/img/wn/{icon}@2x.png`

### Open-Meteo (`open-meteo`)

- **Free, no API key required**
- Two-step fetch: geocode city via `geocoding-api.open-meteo.com`, then fetch forecast via `api.open-meteo.com`
- WMO weather codes are mapped to OWM-compatible icon codes for a consistent UI
- Suitable for local development and demos

---

## Project Structure

```
src/
├── api/
│   ├── providers/
│   │   ├── open-meteo/        # Open-Meteo adapter + types
│   │   └── owm/               # OpenWeatherMap adapter + types
│   ├── weather-adapter.ts     # WeatherAdapter interface
│   └── weather-provider.ts    # Selects active adapter from env var
├── components/
│   ├── current-weather/
│   ├── favorites-list/
│   ├── forecast-list/
│   ├── search-bar/
│   └── ui/                    # Spinner, ErrorMessage, EmptyState
├── context/
│   ├── context.ts             # Barrel re-export
│   └── weather-context.tsx    # WeatherProvider + WeatherContext
├── hooks/
│   ├── hooks.ts               # Barrel re-export
│   ├── use-favorites.ts
│   ├── use-local-storage.ts
│   └── use-weather-context.ts
├── types/
│   └── weather.ts             # Shared internal types
├── app.tsx
├── index.css
└── main.tsx
```

---

## State Management

TanStack React Query handles all server state. Context exposes derived values to the component tree.

```
QueryClientProvider (staleTime: 5 min, retry: 1)
└── WeatherProvider
    ├── useQuery(['currentWeather', city])   — enabled only when city is set
    ├── useQuery(['forecast', city])         — enabled only when city is set
    └── useFavorites()                       — localStorage-backed CRUD
```

`FetchStatus` (`'idle' | 'loading' | 'error' | 'success'`) is derived from query state inside `WeatherProvider` and exposed via context.

---

## Available Scripts

| Script             | Description                       |
| ------------------ | --------------------------------- |
| `pnpm dev`         | Start Vite dev server             |
| `pnpm build`       | Type-check + production build     |
| `pnpm preview`     | Serve production build            |
| `pnpm lint`        | Run all four linters in parallel  |
| `pnpm lint:js`     | ESLint only                       |
| `pnpm lint:format` | Prettier check                    |
| `pnpm lint:files`  | ls-lint filename convention check |
| `pnpm lint:editor` | editorconfig-checker              |
| `pnpm format`      | Prettier auto-fix all files       |

---

## Tooling

### ESLint (`eslint.config.ts`)

Flat config written in TypeScript (executed via `jiti`). Active plugin set:

| Plugin                        | Purpose                                                         |
| ----------------------------- | --------------------------------------------------------------- |
| `@eslint/js`                  | Core JS recommended rules                                       |
| `@typescript-eslint`          | TypeScript strict type-checked rules                            |
| `@stylistic/eslint-plugin`    | Padding lines, class member spacing                             |
| `eslint-plugin-import`        | Import order, no-default-export, exports-last                   |
| `eslint-plugin-perfectionist` | Alphabetical sorting of imports, exports, interfaces, JSX props |
| `eslint-plugin-sonarjs`       | Complexity limits, no nested ternaries, read-only props         |
| `eslint-plugin-unicorn`       | Modern JS patterns (no nested ternary, prefer globalThis, etc.) |
| `eslint-plugin-react`         | React-specific rules                                            |
| `eslint-plugin-react-hooks`   | Rules-of-hooks and exhaustive-deps                              |
| `eslint-plugin-react-refresh` | Vite HMR compatibility warnings                                 |

Key rules enforced:

- Exports must appear at the **end of the file** (`no-restricted-syntax`)
- `import { type X }` inline form required — `import type { X }` is forbidden
- No TypeScript `enum` — use `const` object instead
- No wildcard imports/exports (`import *` / `export *`)
- All identifiers, file names, and JSX props sorted alphabetically
- Config files (`vite.config.ts`, `tailwind.config.js`, etc.) run without type-aware rules

### Prettier (`prettier.config.js`)

```js
singleQuote: true;
trailingComma: 'none';
printWidth: 80;
tabWidth: 2;
semi: true;
```

Run `pnpm format` to auto-fix all files. `pnpm lint:format` checks without writing.

### ls-lint (`.ls-lint.yml`)

Enforces **kebab-case** for every file and directory under `src/`. A commit with a file named `MyComponent.tsx` will fail.

### EditorConfig (`.editorconfig`)

Consistent indentation and line endings across editors — 2-space indent, LF line endings, UTF-8 encoding.

### lint-staged (`lint-staged.config.js`)

Runs `lint:editor`, `lint:files`, and `lint:format` against staged files. Called from the git hook via `simple-git-hooks`.

---

## Git Hooks

Managed by [`simple-git-hooks`](https://github.com/toplenboren/simple-git-hooks). Configured in `package.json`:

```json
"simple-git-hooks": {
  "pre-commit": "pnpm run lint"
}
```

The `prepare` script re-installs hooks automatically on every `pnpm install`:

```json
"prepare": "simple-git-hooks"
```

The pre-commit hook runs all four linters in parallel. A commit is blocked if any linter exits with a non-zero code.

To install or re-install hooks manually (e.g. after cloning into an existing repo):

```bash
pnpm exec simple-git-hooks
```

---

## Environment Variables Reference

| Variable                | Default | Values              | Description                                              |
| ----------------------- | ------- | ------------------- | -------------------------------------------------------- |
| `VITE_WEATHER_PROVIDER` | `owm`   | `owm`, `open-meteo` | Selects the active weather data provider                 |
| `VITE_OWM_API_KEY`      | —       | string              | OpenWeatherMap API key (required when provider is `owm`) |

Copy `.env.example` to `.env` and fill in the values. The `.env` file is git-ignored.

---

## Node Version

The project pins Node via `.nvmrc`:

```
22.21
```

Activate it with:

```bash
nvm use
```
