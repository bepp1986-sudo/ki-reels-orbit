# ki-reels-orbit
## AI Orbit Carousel

Vertikales Remotion-Reel in React und TypeScript. Das Beispiel läuft 20 Sekunden bei 1080 × 1920 Pixeln und 30 fps. Die Ausgabe ist stumm.

Mit Node.js 24 und npm im Repository ausführen:

```sh
npm ci
npm start
```

In Remotion Studio die Komposition **OrbitReel** wählen. Weitere Befehle in einem zweiten Terminal:

- `npm run check` prüft TypeScript.
- `npm run still -- --frame=150` schreibt ein Standbild nach `out/frame.png`.
- `npm run render` exportiert das H.264-Video nach `out/orbit.mp4`.

Linux verwendet vorhandenes Chromium unter `/usr/bin/chromium`. Sonst lädt Remotion beim ersten Render seinen Browser herunter. Inter ist lokal im npm-Paket enthalten.

### Eigene Folge

In `src/data/episode.json` Titel, Kategorie, Kanal und `secondsPerItem` ändern. Die Länge ergibt sich aus der Anzahl der Einträge in `items`. Verwende mindestens einen Eintrag, kurze Labels und Farben im Format `#RRGGBB`. Ein Beispiel für eine Hervorhebung ist `Dein *erstes Reel* ist fertig.`. Die unterstützten Lucide-Icons stehen in `icons` in `src/OrbitReel.tsx`. Weitere Icons dort importieren und ergänzen.

Optional ein nahtlos geschnittenes H.264-Video mit dunklem Hintergrund als `public/avatar-loop.mp4` oder ein freigestelltes Bild als `public/avatar.png` ablegen. Studio danach neu laden. Das Video hat Vorrang. Ohne Datei erscheint der animierte Roboter.
