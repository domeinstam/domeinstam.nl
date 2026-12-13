# domeinstam.nl

Persoonlijke website van Rens Stam (Domein Stam). Eén pagina, gebouwd met Jekyll en gehost op GitHub Pages.

## Opbouw

| Pad | Inhoud |
| --- | --- |
| `index.html` | De pagina: indeling en verwijzingen naar de teksten |
| `_data/teksten.yml` | Alle teksten van de pagina |
| `_includes/` | Herbruikbare stukken: merkkaart, iconen, jaarringen |
| `css/site.css` | Opmaak |
| `js/site.js` | Uitklappen van alinea's, inschuiven bij scrollen, gelijke hoogte van merkkaarten |
| `img/` | Foto's, logo's en schermafbeeldingen |
| `admin/` | Beheerscherm (Sveltia CMS), instellingen in `admin/config.yml` |
| `_apps/teksten.yml` | Teksten van apps.domeinstam.nl |

## Teksten aanpassen

Via [domeinstam.nl/admin](https://domeinstam.nl/admin/), inloggen met een GitHub-token.
Opslaan maakt een commit op `main`; GitHub Pages zet de wijziging binnen een paar minuten live.

De schuifknop "Open voor nieuwe mogelijkheden" bepaalt welke teksten de pagina toont.
Staat hij uit, dan gebruikt de pagina de teksten onder "In loondienst"; lege velden vallen terug op de gewone teksten.

## Teksten van apps.domeinstam.nl

Die staan in `_apps/teksten.yml` en zijn in hetzelfde beheerscherm te bewerken.
Na opslaan zet `.github/workflows/apps-teksten.yml` het bestand over naar de repository `domeinstam/domeinstam.github.io`.
Daarvoor gebruikt de workflow de deploy key in het secret `APPS_DEPLOY_KEY`.
Wijzig die teksten dus nooit rechtstreeks in de apps-repository.

## Opmaak of indeling aanpassen

Wijzig `index.html`, `css/site.css` of de bestanden in `_includes/` en push naar `main`.
Controleer vooraf de pagina op een breed scherm en op mobiel.
Na een wijziging in `css/site.css` of `js/site.js` het versienummer achter de link in `index.html` ophogen (`?v=2`), zodat browsers de nieuwe versie laden.
