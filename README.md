# RdyToWatch

A phone app for keeping track of the movies you want to watch, built with Expo and React Native for the Cross-Platform Development course.

## Features

- Watchlist with poster, genre, release year, running time and star rating
- Summary of the number of movies and their average rating
- Filter by genre: Action, Sci-Fi, Drama or Comedy
- Sort by newest or longest
- Pull to refresh
- Long press a movie to delete it, with a confirmation dialog
- Loading, error (with retry) and empty states
- Light and dark theme, following the phone's setting
- One, two or three columns, depending on the screen width
- Labels and hints for screen readers

The app uses sample data for now, so deleted movies come back after a refresh.

## Run the app

```bash
npm install
npx expo start
```

Scan the QR code with [Expo Go](https://expo.dev/go) on your phone.

## Project structure

| Folder | Contents |
|---|---|
| `src/app` | Screens and navigation (Expo Router) |
| `src/components` | Reusable components |
| `src/data` | Sample movies and the fake API |
| `src/constants`, `src/hooks` | Theme colours, spacing and font sizes |

## Checks

```bash
npx expo lint
npx tsc --noEmit
```
