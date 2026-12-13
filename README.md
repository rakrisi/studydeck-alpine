# StudyDeck

**Active recall, offline.** A small flashcard app for college exam revision, built with plain HTML, CSS, and [Alpine.js](https://alpinejs.dev/). No build step, no backend, no accounts.

**Live app:** <https://rakrisi.github.io/studydeck-alpine/>

![StudyDeck overview](https://raw.githubusercontent.com/rakrisi/studydeck-alpine/main/screenshots/overview.webp)

## What it does

- Create colour-coded decks for each subject
- Add, edit, and delete question/answer cards
- Study a shuffled deck with a flip animation and keyboard shortcuts
- Track which cards you know and which need another pass
- Search across decks and cards
- Back up everything to a JSON file and import it on another device
- Works offline and keeps every change in `localStorage`

## Run it

You only need a browser. Because the app loads local JavaScript files, open it through a small web server rather than double-clicking `index.html`.

```bash
git clone https://github.com/rakrisi/studydeck-alpine.git
cd studydeck-alpine
python3 -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000).

On Windows, `py -m http.server 8000` works too. If you use VS Code, the **Live Server** extension is an alternative.

## Keyboard shortcuts

| Key | Action |
| --- | --- |
| `Space` / `Enter` | Flip the current card |
| `1` or `→` | Mark the answer as known |
| `2` or `←` | Send the card back for review |
| `Esc` | Close a dialog or end the session |

## Project structure

```text
studydeck-alpine/
├── index.html          # markup and Alpine directives
├── css/
│   └── styles.css      # design tokens, layout, components, responsive rules
├── js/
│   ├── app.js          # Alpine component, storage, study logic
│   └── alpine.min.js   # vendored Alpine.js 3.17.6
├── assets/
│   └── favicon.svg
├── screenshots/
│   ├── overview.webp
│   ├── deck.webp
│   └── study.webp
├── LICENSE
└── README.md
```

## How it works

`index.html` declares one Alpine component on `<body>`:

```html
<body x-data="studyDeck">
```

`js/app.js` registers that component with `Alpine.data('studyDeck', ...)`. The component owns the deck list, the current view, dialog state, and the active study session. Getters such as `filteredDecks`, `deckMastery`, and `sessionScore` derive everything else, so there is only one source of truth.

Decks are saved as JSON under the `studydeck:v1` key. Export/import uses the same shape, which makes backups portable:

```json
{
  "version": 1,
  "decks": [
    {
      "id": "deck_...",
      "title": "Operating Systems",
      "subject": "CSE · Semester 3",
      "color": "violet",
      "cards": [
        { "front": "What is a page fault?", "back": "..." }
      ]
    }
  ]
}
```

## Privacy

There is no server and no analytics. Your decks never leave the browser unless you export a backup. Clearing site data removes them permanently, so export first if you care about the decks.

## Learn how it was built

The full 16-chapter beginner course is on MiniProject.app:

**<https://www.miniproject.app/tutorials/alpinejs-flashcards>**

It starts from "what is a website?" and builds this app one Alpine directive at a time.

## License

MIT. Use it, remix it, and submit it as your own mini-project.
