# @updaite_ki · Visuelles Produktions-System (Remotion)

Diese Regeln gelten automatisch für JEDES neue Reel – unabhängig vom Thema.

## 1. Marken-Rahmen vs. Bühne (Strikte Trennung)
- **Marken-Klammer (Gold `#F5D061` auf `#090805` / `#1F1909`):**
  Nur für den Header oben, den Rahmen um hervorgehobene *Keywords* in den 56px-Untertiteln, den Avatar-Bereich und das 2×3-Outro-Raster.
- **Bühne (`LiveVisualStage.tsx`, `y = 240` bis `1340`):**
  NIEMALS monochrom gold einfärben! Alle Objekte, Icons, Logos und Grafiken auf der Bühne erscheinen in ihren **echten Natur- und Originalfarben** (z. B. OpenAI `#10A37F`, Claude `#D97757`, Gemini `#4285F4`, vollfarbige 3D-PNGs in `public/icons/`).

## 2. Tempo & Szenen-Struktur (5 bis 8 schnelle Szenen)
- **Hohes Pacing:** Baue **5 bis 8 abwechslungsreiche Szenen** (alle 4–6 Sekunden ein klarer visueller Wechsel, passend zu den `segments` in `episode.json`) – niemals 10+ Sekunden lang dasselbe Bild stehen lassen!
- **Jede Szene kombiniert mindestens zwei Bausteine:**
  1. **3D-Raumtiefe (`PerspectiveStage`):** Perspektivische Flächen (`perspective(900px) rotateX(...)`), Spotlights oder Lichtstrahlen statt flacher 2D-Kästen.
  2. **Plastische 3D-Objekte (`80px–150px`):** Vollfarbige 3D-PNGs aus `public/icons/` oder detaillierte Vektor-Illustrationen mit Schlagschatten – niemals primitive CSS-Kreise oder Emojis.
  3. **Animierte Live-Zähler (`AnimatedCounter`):** Große Zahlen, die sichtbar hoch- oder runterzählen (`+5 Std.`, `+250 €`, `100 %`).
  4. **Geneigte Pop-up-Stempel (`StampBadge`):** Leicht schräge (`-3deg` bis `3deg`) `spring()`-Badges für Reaktionen, Vorher/Nachher-Urteile oder Ergebnisse.

## 3. Strikte Verbote
- KEINE Stockfotos (keine Büro-, Mikrofon- oder Gaming-Fotos).
- KEINE System-Emojis (`🎛️`, `⚡`, `📻`, `🚀` etc.).
- KEINE verpixelten Mauszeiger-Grafiken.
- Maximal **2 Fokus-Elemente pro Szene** (klarer Blickfang, kein überladenes Dashboard).
- Untertitel unten links immer **56 px ExtraBold**, maximal **3–4 Wörter pro Zeile**.

## 4. Token-sparender Workflow
- Überschreibe bei neuen Themen immer `src/data/episode.json` und `src/components/LiveVisualStage.tsx` sauber ohne Altlasten.
- Rendere im ersten Schritt immer genau **1 Kontrollbild pro Szene** (dynamisch passend zur Anzahl der Szenen in `episode.json` + Intro Frame 0) und `public/anleitung.pdf` – kein MP4, kein ElevenLabs, kein Push vor Freigabe.
