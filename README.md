# Hygge · Thuis op jouw tempo

Een woonwinkel voor stellen tussen de sleutel en de eerste nacht. Samen meten kan trouwens net zo goed een relatietest zijn. De meetkaart bewaart daarom de centimeters.

## Publiceren op GitHub Pages

In de website-ZIP staan index.html, de overige pagina’s en de bijbehorende mappen direct in de hoofdmap. In het volledige pakket staan dezelfde bestanden onder docs. Kies één van de twee routes.

1. Zet alleen de inhoud van de website-ZIP in de hoofdmap van de website-repository. Of plaats dezelfde bestanden in de map docs als die map nu al de publicatiebron is.
2. Open Settings → Pages → Build and deployment → Deploy from a branch. Kies de publicatietak en de bijbehorende map, / (root) of /docs. Sla de keuze op.
3. Bezoek de web-URL. Open de pagina vanuit de gepubliceerde map. De site gebruikt relatieve verwijzingen en heeft geen eigen bouwstap nodig. Een dubbelklik op een lokaal HTML-bestand biedt geen betrouwbare toegang tot de prijsbestanden.
4. Houd documenten, uitwerkingen en brondata buiten de openbare site. De vorige site gebruikt andere adressen achter het hekje. Deel na de overstap de nieuwe paginalinks.

GitHub-documentatie bij deze werkwijze
https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Prijzen aanpassen

Open data/prijzen.json. Alle tarieven staan in euro’s. Bewerk alleen de getallen. Laat de namen, aanhalingstekens, komma’s en accolades intact. Gebruik voor centen een punt. Een bedrag van € 149,50 schrijf je als 149.50. Vermijd een afsluitende komma bij de laatste regel van iedere groep.

| Onderdeel | Betekenis |
| --- | --- |
| producten | De prijs per model. De sleutel is de naam in kleine letters. |
| kleurtoeslagen | Meerprijs boven op de basisprijs per uitvoering. |
| opslag | zelf voor eigen opslag, flex bij gebruik en zeker vooraf. |
| bezorging | Eén bedrag per bezorgde bestelling. |
| leen.keuze | Bedrag voor de hele gekozen leenaanvraag gedurende veertien dagen. |
| leen.overname | Overnamebedrag per afzonderlijk leenmeubel. |

Na opslaan en het publiceren van de wijziging leest de site het bestand opnieuw in. Controleer de collectie, de productpagina en de mand. De twee voorbeeldopstellingen, de planner en de overnameprijs worden afgeleid van dezelfde bedragen. De uitleg van de voorwaarden staat in de HTML. Als de termijn, het gratis afhalen of een andere voorwaarde verandert, pas dan ook de tekst aan. De Word-documenten en beelden zijn momentopnamen.

## Presenteren

- Begin bij index.html. Kies Meetkaart via de eerste hulpvraag of de voettekst. Probeer 340 bij 300 cm en € 1.000. Voeg de tafel met twee stoelen toe.
- Vergelijk in de mand de kosten bij Flex en Zeker en open de planner. Kies een datum van uitstel na de eerste nacht.
- Via Woonatelier bereik je het winkelscherm. Op een gedeeld toestel kun je na afloop via Gegevens en demo alles lokaal wissen.
- Klik bij een product op Pas in je kamer. Zonder camera is de voorbeeldkamer of een eigen foto bruikbaar. De foto blijft in de basiskleur. De grootte is handmatig en indicatief.
- Tips & socials bevat de lokale video’s zonder geluid en de losse beelden. Een netwerkverbinding met sociale platforms is overbodig.

## Opbouw

De 36 HTML-pagina’s bevatten de vaste inhoud. Bootstrap 5.3.8 en Manrope staan lokaal. De opmaak staat in css/hygge.css. De scripts zijn per interactie gescheiden. data/modellen.json bevat productnamen en uitvoeringen voor de mand. De licenties staan bij de bestanden onder vendor en assets/fonts.

De bezoekuren, levervoorwaarden en het vestigingsgebied zijn ontwerpkeuzes. Het atelier is nog niet geopend. Er zijn geen voorraadkoppeling, online betaling of echte reserveringen. Er worden geen aanvragen verstuurd. De camera is afhankelijk van toestel en toestemming. De gegevens van een woonplan gaan niet automatisch mee naar een ander apparaat.
