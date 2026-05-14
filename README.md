# 🥨 Speisekarte — Learn to Read German Menus

A self-contained static web app to learn how to read menus and order food, drinks, and pastries in German-speaking countries (Germany, Austria, Switzerland, South Tyrol).

## Open it

No build step, no server required. Just open `index.html` in a modern browser:

```bash
open index.html        # macOS
xdg-open index.html    # Linux
start index.html       # Windows
```

Or serve it with any static file server, e.g.:

```bash
python3 -m http.server 8080
# then open http://localhost:8080
```

## What's inside

| Tab | What it does |
|---|---|
| **Browse** | 330+ food, drink, and menu vocabulary items, organized by 30 categories. Searchable. Each word has a pronunciation guide, gender (der/die/das), and — for prepared dishes — a description that goes beyond literal translation (e.g., Wiener Schnitzel: "Thinly pounded veal cutlet, breaded and pan-fried — like Italian cotoletta alla milanese."). Click 🔊 to hear the German pronunciation. |
| **Phrases** | 80+ situational phrases organized by scene: arriving, asking about the menu, ordering, during the meal, paying, café/bakery, beer garden, special requests, reservations. |
| **Flashcards** | Spaced-repetition-style practice. Cards you mark "Again" or "Hard" come back more often; "Easy" cards fade. Progress saved in your browser. |
| **Quiz** | Four modes: German→English (multiple choice), English→German, listen-and-type, and pick-the-correct-article. |
| **Dialogues** | Six full restaurant/café/beer-garden conversations with line-by-line audio and a "play full dialogue" button. |
| **Places** | Guide to the different establishment types — Gasthaus, Wirtshaus, Biergarten, Konditorei, Heuriger, etc. — with what to expect at each. |
| **Tips** | Etiquette: greetings, seating, ordering tap water, toasting, tipping (Trinkgeld), paying, menu vocabulary footnotes. |

## Pronunciation audio

Audio uses the browser's built-in Web Speech API and the German voice installed on your system. Works best in:

- Chrome / Edge — uses a high-quality cloud voice
- Safari — uses the macOS/iOS system voice (set one up in System Settings → Accessibility → Spoken Content)
- Firefox — works if a German TTS engine is installed on the OS

The 🐢 button on listening quizzes plays a slower version.

## Files

```
.
├── index.html      ← page structure
├── styles.css      ← visual styling
├── data.js         ← all vocabulary, phrases, dialogues, place descriptions
└── app.js          ← tab logic, search, flashcards, quiz, audio
```

All data is in `data.js` — easy to extend with more vocabulary or phrases.
