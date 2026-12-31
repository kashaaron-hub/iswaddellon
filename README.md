# Is it on?

The page at [iswaddellon.com](https://iswaddellon.com): one answer for kiting at Waddell Creek today, the best window, and tomorrow.

It has no forecast of its own. It reads `status.json`, which the Waddell Wind tracker rebuilds about every 15 minutes, and shows that call. If the file is more than 3 hours old it says "Can't call it" and shows nothing else.

- `index.html`, `style.css`, `app.js`: the page
- `banners/`, `fonts/`: the seven decks, one per weekday, changing at midnight Pacific
- `CNAME`: the address. Keep this file, or the site loses its domain.
