# fxmy.de

Gemischte Projekte auf fxmy.de. Jeder Ordner unter `projekte/` ist nach einem Push auf `main` unter `https://fxmy.de/<ordner>/` erreichbar.

| Ordner | Adresse | Inhalt |
|---|---|---|
| `projekte/logicals` | fxmy.de/logicals/ | Logikrätsel fürs Handy (Quelle: `quelle/logicals`) |

`fxmy.de/hrc/` gehört nicht hierher, sondern wird aus `clickdrum/hrc` ausgeliefert. Das Deployment verweigert einen Ordner mit diesem Namen.

## Neues Projekt
Ordner unter `projekte/` anlegen (nur Kleinbuchstaben, Ziffern, Bindestriche), `index.html` hinein, pushen.

## Secrets
Unter Settings > Secrets and variables > Actions:

- `SFTP_HOST`, `SFTP_USER`, `SFTP_PASSWORD`: Zugang bei Strato mit Zugriff auf das Verzeichnis von fxmy.de
- `SFTP_PATH`: Pfad zu diesem Verzeichnis aus Sicht des SFTP-Benutzers

## Gut zu wissen
- Gelöscht wird nur innerhalb der Projektordner. Ein hier entfernter Ordner bleibt auf dem Server liegen und muss dort von Hand gelöscht werden.
- `.htaccess` und `.htpasswd` werden weder hochgeladen noch gelöscht.
- fxmy.de leitet sonst auf clickdrum.de weiter. Betrifft das auch einen Projektordner, schlägt der Schritt „Erreichbarkeit prüfen“ fehl.
- Leitet ein neuer Projektordner weiter, unter Actions den Workflow „Ordner von der Weiterleitung ausnehmen“ mit dem Ordnernamen starten. Er sichert die `.htaccess` als `.htaccess.vorher` und nimmt die Änderung zurück, wenn danach etwas nicht stimmt.
