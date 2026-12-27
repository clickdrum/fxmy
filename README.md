# fxmy.de

Gemischte Projekte auf fxmy.de. Jeder Ordner unter `projekte/` ist nach einem Push auf `main` unter `https://fxmy.de/<ordner>/` erreichbar.

| Ordner | Adresse | Inhalt |
|---|---|---|
| `projekte/logicals` | fxmy.de/logicals/ | Logikrätsel fürs Handy (Quelle: `quelle/logicals`) |

`fxmy.de/hrc/` gehört nicht hierher, sondern wird aus `clickdrum/hrc` ausgeliefert. Auch `fxmy.de/zeit/` liegt schon auf dem Server. Das Deployment verweigert Ordner mit diesen beiden Namen.

## Neues Projekt
Ordner unter `projekte/` anlegen (nur Kleinbuchstaben, Ziffern, Bindestriche), `index.html` hinein, pushen.

## Secrets
Unter Settings > Secrets and variables > Actions:

- `SFTP_HOST`, `SFTP_USER`, `SFTP_PASSWORD`: Zugang bei Strato mit Zugriff auf das Verzeichnis von fxmy.de
- `SFTP_PATH`: Pfad zu diesem Verzeichnis aus Sicht des SFTP-Benutzers

## Gut zu wissen
- Gelöscht wird nur innerhalb der Projektordner. Ein hier entfernter Ordner bleibt auf dem Server liegen und muss dort von Hand gelöscht werden.
- fxmy.de leitet auf clickdrum.de weiter. Jeder Projektordner braucht deshalb eine eigene `.htaccess` mit `RewriteEngine On` (Vorlage: `projekte/logicals/.htaccess`).
- Eine `.htaccess` aus dem Repo überschreibt die auf dem Server. Ohne eine im Repo bleibt die auf dem Server unverändert.
