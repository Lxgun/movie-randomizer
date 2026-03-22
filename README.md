# Movie Randomizer Starter

This is a starter Expo app for a movie-randomizer product that can filter by actor, director, rating, year, and streaming platforms such as Netflix, Max, Hulu, and Paramount+.

## What is included

- Expo Router app structure
- Home filter screen
- Random movie picker using TMDB discover API
- Movie detail screen
- US streaming-provider badges
- Local history to reduce repeats
- Supabase SQL schema for custom categories

## Before you run it

You need:

1. Node.js 20+
2. Expo CLI support through `npx create-expo-app` / `npx expo`
3. A TMDB API key
4. Optional: a Supabase project for user categories

## Setup

Install packages:

```bash
npm install
```

Open `app.json` and fill in:

```json
{
  "expo": {
    "extra": {
      "tmdbApiKey": "YOUR_TMDB_KEY",
      "supabaseUrl": "YOUR_SUPABASE_URL",
      "supabaseAnonKey": "YOUR_SUPABASE_ANON_KEY"
    }
  }
}
```

Start the app:

```bash
npx expo start
```

## Important notes

- Right now the app filters platforms by TMDB watch-provider IDs and assumes region `US`.
- The `genre` and `customCategory` inputs are UI placeholders in this starter. You should wire genres to TMDB genre IDs and custom categories to Supabase next.
- Streaming catalogs change constantly, so provider results should always be treated as live data rather than hardcoded data.

## Next features to build

1. Replace the free-text genre box with a selectable TMDB genre picker.
2. Add Supabase auth.
3. Create screens to save custom categories and add/remove movies.
4. Add watch history, watchlist, and exclude-watched filters.
5. Add group mode where multiple users combine their services.

## Good build order

1. Run this starter locally.
2. Verify TMDB movie discovery and provider filtering.
3. Add genre IDs and a proper discover query builder.
4. Add Supabase categories.
5. Ship TestFlight/internal Android build.
