# ki-reels-orbit
## 3-Card Tech Stage – Amber-Gold

Vertikales Remotion-Reel in React und TypeScript. Das Beispiel läuft 60 Sekunden bei 1080 × 1920 Pixeln und 30 fps. Die Ausgabe ist stumm.

Mit Node.js 24 und npm im Repository ausführen:

```sh
npm ci
npm start
```

In Remotion Studio die Komposition **OrbitReel** wählen. Weitere Befehle in einem zweiten Terminal:

- `npm run check` prüft TypeScript.
- `npm run still -- --frame=30` schreibt ein Standbild nach `out/frame.png`.
- `npm run render` exportiert das H.264-Video nach `out/orbit.mp4`.

Linux verwendet vorhandenes Chromium unter `/usr/bin/chromium`. Sonst lädt Remotion beim ersten Render seinen Browser herunter. Plus Jakarta Sans (600, 700 und 800) ist über Fontsource lokal eingebunden.

### Eigene Folge

In `src/data/episode.json` stehen `tag`, `headline`, `subHeadline`, `secondsPerCard`, `cards` und `outroTitle`. Die Komposition zeigt das Cover 90 Frames lang, danach jede Karte für die eingestellte Dauer und das Outro für 60 Frames.

Verwende mindestens drei Karten mit `icon`, `title`, `description` und `caption`. Die Lucide-Symbole sind in `src/OrbitReel.tsx` definiert. Sternchen markieren goldene Wörter in Überschriften und Untertiteln. Mit `\n` lässt sich ein Zeilenumbruch setzen. Das freigestellte Profilbild liegt in `public/avatar.png`.

Die ersten drei Karten bilden die Übersicht in Intro und Outro. Im Hauptteil folgen Orbit, Stufen-Timeline und Hologramm im Wechsel. Ab Karte vier beginnt die Abfolge erneut. Jede Szene hat drei gleich lange Phasen. Bei 18 Sekunden pro Karte dauern sie jeweils sechs Sekunden.
