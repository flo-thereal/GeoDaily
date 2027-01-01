# GeoDaily

A daily geography quiz for the browser: ten questions about flags, capitals and places on the map, the same ones for everybody.

**[Play](https://flo-thereal.github.io/GeoDaily/)**

![A question in GeoDaily: find a place on the world map](public/about/assets/geodaily-map.png)

There's no account and no tracking. Your streak and your answers stay in your browser.

## How it works

It's a static website on GitHub Pages, without a server or a database.

- A GitHub Action runs every night and asks Google Gemini for new questions, two weeks ahead. If Gemini fails or repeats a country from the last week, a script picks the questions instead. Each day is one file in `public/data/challenges/`.
- If a day's file is missing, the browser builds the questions itself from the country data in `src/data/countries.json`. The date decides which ones, so everybody still gets the same quiz.
- For a country, your guess has to be inside the border. For a capital, closer is better: from 500 km away you get nothing.

Built with React, TypeScript, Leaflet and Vite. The map comes from [CARTO](https://carto.com) and [OpenStreetMap](https://www.openstreetmap.org), the borders from [geoBoundaries](https://www.geoboundaries.org) and [Natural Earth](https://www.naturalearthdata.com), the flags from [flagcdn.com](https://flagcdn.com), the fonts from Google Fonts.

## Run it yourself

You need Node.js 20 or newer.

```bash
npm install
npm run dev
```

```bash
npm test            # unit tests
npm run test:e2e    # plays a whole quiz in a real browser
```

How it gets online, and which key the daily questions need: [DEPLOYMENT.md](DEPLOYMENT.md).

## Questions and bugs

Open an [issue](https://github.com/flo-thereal/GeoDaily/issues).

## License

[Apache 2.0](LICENSE)
