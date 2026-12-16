# Slides for weeks 4 and 5

The finished slides are the two `.html` files one folder up. Download one and double-click it. Each file holds everything it needs, and works offline (the live book search then uses saved results).

| Key | What it does |
| --- | --- |
| Arrow keys, Space | Next or previous step |
| F | Full screen |
| O | All slides, as a bookshelf |
| Home, End | First or last slide |

## Change the slides

```sh
npm install
npm run build        # both decks
node build.mjs 5     # only week 5
```

- `src/week-4/slides.js` and `src/week-5/slides.js` hold the titles, captions and order.
- `src/week-N/snippets.js` lists the code on the slides. It is read from the `week-N` folders by line number, so check the line numbers if you edit those files.
- `src/week-N/stages/` holds the interactive part of each slide.
