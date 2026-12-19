# ki-reels-orbit
## AI Orbit Carousel

Vertikales Remotion-Reel in React und TypeScript. Das Beispiel läuft 24,67 Sekunden bei 1080 × 1920 Pixeln und 30 fps. Die Ausgabe ist stumm.

Mit Node.js 24 und npm im Repository ausführen:

```sh
npm ci
npm start
```

In Remotion Studio die Komposition **OrbitReel** wählen. Weitere Befehle in einem zweiten Terminal:

- `npm run check` prüft TypeScript.
- `npm run still -- --frame=150` schreibt ein Standbild nach `out/frame.png`.
- `npm run render` exportiert das H.264-Video nach `out/orbit.mp4`.

Linux verwendet vorhandenes Chromium unter `/usr/bin/chromium`. Sonst lädt Remotion beim ersten Render seinen Browser herunter. Playfair Display (800 normal und kursiv) und Plus Jakarta Sans (700 und 800) sind über Fontsource lokal eingebunden.

### Eigene Folge

In `src/data/episode.json` Titel, Kategorie, Kanal und `secondsPerItem` ändern. Die Länge umfasst 65 Frames Intro, die Laufzeit aller Einträge in `items` und 75 Frames Outro. Verwende mindestens einen Eintrag, kurze Labels und Farben im Format `#RRGGBB`. Ein Beispiel für eine Hervorhebung ist `Dein *erstes Reel* ist fertig.`. Die Marken und Lucide-Ersatzsymbole stehen in `src/components/BrandIcons.tsx`. Weitere Icons dort importieren und ergänzen.

Das runde Profil verwendet `public/avatar.png`. Der optionale `channelHandle` bleibt standardmäßig leer. Für die Schlussfrage und die leuchtende Pill bearbeite `outroTitle` und `outroSubtitle`.

Die Markenlogos stammen aus `react-icons/si` (5.5.0). Veo verwendet das Google-G. Die Farben werden in `src/data/episode.json` festgelegt.
