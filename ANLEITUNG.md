# Kasse als Offline-App auf Android

Die Kasse ist eine Web-App. Einmal installiert, läuft sie wie eine normale App vom Startbildschirm. Danach braucht sie **kein Internet mehr**.

## 1. Einmalig: online stellen (nur für die Person, die die Kasse betreut)

Damit Android die App offline speichern kann, muss sie über **https** erreichbar sein. Am einfachsten geht das mit GitHub Pages:

1. Den Code auf GitHub hochladen: `git push`
2. Auf GitHub das Repository öffnen → **Settings** → **Pages**
3. Unter „Build and deployment“: Source **Deploy from a branch**, Branch **main**, Ordner **/ (root)** → **Save**
4. Nach ca. 1 Minute ist die Kasse erreichbar unter
   **https://anonymous-turtle.github.io/finnland_natuerlich/**

Wenn das Repository privat ist und GitHub Pages dafür nicht freigeschaltet ist, kann man den Ordner auch per Drag & Drop auf <https://app.netlify.com/drop> hochladen. Das liefert ebenfalls eine https-Adresse.

## 2. Auf jedem Android-Handy oder -Tablet installieren

Dafür braucht das Gerät **einmal Internet**, zum Beispiel WLAN zu Hause.

1. Die Adresse oben in **Chrome** öffnen.
2. Oben in der Kasse auf den gelben Button **„⤓ App installieren“** tippen und bestätigen.
3. Falls der Button nicht erscheint: rechts oben auf das Chrome-Menü **⋮** tippen, **„App installieren“** wählen (je nach Version auch **„Zum Startbildschirm hinzufügen“**) und bestätigen.
4. Die Kasse über das neue Symbol **„Kasse“** auf dem Startbildschirm öffnen.
5. Beim ersten Öffnen fragt die App: **„Welcher Standort?“** Hier den eigenen Stand antippen (SWE KS, FIN KS, HRO oder HL). Die Auswahl bleibt auf dem Gerät gespeichert.
6. **Offline testen:** Flugmodus an, die App schließen und neu öffnen. Wenn die Produkte angezeigt werden, ist alles bereit.

## 3. Im Betrieb

- **Standort ändern:** **☰ Menü** → **Standort wechseln**. Die offene Bestellung wird dabei geleert.
- **Preise ändern:** **☰ Menü** → Preise anpassen → **Speichern**. Änderungen gelten nur auf diesem Gerät und nur für den gewählten Standort.
- Der Bildschirm bleibt an, solange die Kasse geöffnet ist.

## Gut zu wissen

- **Updates kommen von selbst:** Nach einem neuen Commit (`git push`) prüft die App, ob es eine neue Version gibt. Das passiert beim Öffnen, wenn das Internet zurückkommt, wenn die App wieder in den Vordergrund kommt und alle 10 Minuten.
  - Wenn gerade keine Bestellung offen ist, lädt die App die neue Version sofort neu.
  - Wenn eine Bestellung offen ist, erscheint ein gelber Hinweis. Die neue Version wird dann bei **„Neue Bestellung“** geladen, oder sofort mit **„Jetzt laden“**.
  - Der gewählte Standort und eigene Preise bleiben dabei erhalten. Ohne Internet läuft einfach die zuletzt geladene Version weiter.
  - Bei GitHub Pages kann es nach dem Push bis zu 10 Minuten dauern, bis die neue Version ausgeliefert wird.
- **Daten nicht löschen:** Wer in Chrome unter Einstellungen „Website-Daten löschen“ ausführt, löscht auch den gespeicherten Standort und eigene Preise. Die App fragt dann wieder nach dem Standort.
- **Nur Chrome verwenden:** Andere Browser, z. B. der Samsung-Browser, funktionieren meist auch, aber Chrome ist getestet.
- Die App **nicht** über eine lokale Datei (`file://…`) öffnen. So funktioniert der Offline-Modus nicht.
