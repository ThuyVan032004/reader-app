# Margin — a warm reader for small, repeatable reading

Margin is a mobile-first reading app demo built with Expo and React Native. It is designed around one
idea: **a reading habit is built by returning, not by reading more**. Every screen is tuned to lower the
friction of opening a book and to make a short session feel like enough.

The demo runs on iOS and Android with original sample books and PDF/EPUB import from device storage.

## What you can try

- **Log in or create an account** — any username with 3+ characters and a password with 8+ characters.
- **Shelf** — search by title or author, import a PDF or EPUB from this device, and open the account
  menu.
- **Reader** — three reading palettes (paper, sepia, night), adjustable serif size and line spacing,
  bookmarks, highlights in three muted inks, and margin notes. Press and drag across a passage to
  highlight just that range.
- **Rhythm** — current and best streak, a seven-day row, this week's minutes, and goal settings for daily
  minutes or weekly reading days, plus a demo reminder.

## Run it

```bash
npm install
npx expo start          # then press i or a
npx tsc --noEmit        # typecheck
```

`npm run lint` is not configured yet — `npx expo lint` will set up ESLint on first run.

## Stack

- Expo SDK 58, React Native 0.88, React 19, TypeScript strict
- Expo Router with typed routes and protected routes
- Jotai for app state
- No other UI or icon dependencies: `expo-symbols` provides platform icons, and layout,
  progress, and heatmaps use plain views

## Structure

```text
src/app/          route entries only
src/screens/      screen implementations (barrel: ./index.ts)
  reader/         reader screen: shell, parts, sheets/, styles
  guardians/      guardians screen: shell, sheet, styles
src/components/   app-specific components (barrel: ./index.ts)
  common/         base primitives — text, button, icon, inputs, overlays (barrel: ./index.ts)
  streak/         streak card — hero, calendar, goal, flame (barrel: ./index.ts)
src/store/        Jotai atoms (barrel: ./index.ts)
  shelf/          books and annotations atoms (barrel: ./index.ts)
src/constants/    design tokens (barrel: ./index.ts)
src/lib/          date, streak, and copy helpers (barrel: ./index.ts)
  streak/         protection, calendar, stats
src/data/         sample books, chapters, annotations, streak log
src/types/        domain types
```

`docs/design-system.md` documents the visual system, screen specs, the streak model, and what a real
PDF/EPUB implementation needs.
