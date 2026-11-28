# Weihnachtsmarkt-Kasse

Eine Kassen-App für den Weihnachtsmarktstand. Sie läuft im Browser und lässt sich auf Android-Handys und -Tablets als App installieren. Nach der Installation funktioniert sie **ohne Internet**.

**Adresse:** <https://anonymous-turtle.github.io/finnland_natuerlich/>

## Installation (Kurzfassung)

1. Das Gerät mit dem Internet verbinden, z. B. über WLAN.
2. Die Adresse oben in **Chrome** öffnen.
3. Auf den gelben Button **„⤓ App installieren“** tippen. Falls er fehlt: Chrome-Menü **⋮** → **„App installieren“** bzw. **„Zum Startbildschirm hinzufügen“**.
4. Die App über das Symbol **„Kasse“** auf dem Startbildschirm öffnen und den eigenen Standort wählen (SWE KS, FIN KS, HRO oder HL).
5. Zum Testen den Flugmodus einschalten und die App neu öffnen. Werden die Produkte angezeigt, ist alles bereit.

Die ausführliche Anleitung mit Bedienung, Updates und Hinweisen steht in **[ANLEITUNG.md](ANLEITUNG.md)**.

## Für die Betreuung

- Die App wird über **GitHub Pages** ausgeliefert (Settings → Pages → Branch `main`, Ordner `/ (root)`).
- Updates: Änderungen committen und `git push`. Die installierten Apps holen sich die neue Version automatisch, sobald sie online sind.
- Dateien:
  - `index.html`: die komplette App
  - `sw.js`: Service Worker für den Offline-Betrieb
  - `manifest.json`, `icon-192.png`, `icon-512.png`: App-Installation und Symbole
  - `outfit.woff2`: Schrift, lokal eingebunden, damit sie auch offline funktioniert
