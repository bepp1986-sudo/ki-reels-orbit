# ki-reels-orbit
## Goldene 3D-Szenen

Vertikales Remotion-Reel in React und TypeScript. Das Beispiel läuft 58,2 Sekunden bei 1080 × 1920 Pixeln und 30 fps. Die Ausgabe ist stumm.

Mit Node.js 24 und npm im Repository ausführen:

```sh
npm ci
npm start
```

In Remotion Studio die Komposition **OrbitReel** wählen. Weitere Befehle in einem zweiten Terminal:

- `npm run check` prüft TypeScript.
- `npm run still -- --frame=0` schreibt ein Standbild nach `out/frame.png`.
- `npm run render` exportiert das H.264-Video nach `out/orbit.mp4`.

Die Schriften werden lokal über Fontsource geladen.

### Eigene Folge

In `src/data/episode.json` stehen `tag`, `headline`, `subHeadline`, `secondsPerCard`, `cards` und `outroTitle`. Die ersten drei Karten bilden die Übersicht in Intro und Outro. Das Intro dauert 90 Frames, das Outro 36 Frames.

Jede Karte enthält `icon`, `title`, `description` und `caption`. Sternchen markieren hervorgehobene Wörter. Die Bühnen wechseln zwischen Sphäre, Medaille und gestapelten Ebenen. Der Avatar liegt in `public/avatar.png`.

Optional ersetzt ein Markenname oder Slug wie `"brand": "anthropic"` nur das Symbol in der jeweiligen Szene. Die Farbe folgt dem Objekt. Ohne Treffer bleibt das ursprüngliche Symbol erhalten. Die Logos kommen aus Simple Icons, für OpenAI und Microsoft aus Version 11.15.0.
