/* Adventskalender — Fassung „sachlich“
   Ton: sachlich, deutlich, freundlich; belegt mit den Unterlagen der Stadt.
   Seitenangaben nach gedruckter Seitenzählung.
   Sprachliche Überarbeitung 30.11.2026. */
window.RSV_ADVENT = {
  fassung: 'sachlich',
  kicker: 'Adventskalender 2026',
  titel: '24 Türchen zur Stellungnahme der Stadt',
  einleitung:
    '<p>Die Mobilitätsplanung der Stadt Erlangen hat zu 34 Punkten unserer Unterlage für den Ortsbeirat eine schriftliche Stellungnahme verfasst (Stand 21. Oktober 2026). In der Ortsbeiratssitzung am 23. Oktober wurde sie zusammengefasst vorgetragen. Wir haben sie mit den Unterlagen verglichen, die wir aus der Akteneinsicht kennen. Bis Heiligabend öffnen wir jeden Tag ein Türchen: Was schreibt die Stadt, und was sagen die Akten dazu?</p>',
  abschnitte: { stadt: 'Die Stadt schreibt', einordnung: 'Unsere Einordnung', belege: 'Fundstellen' },
  quelleStadt: 'Stellungnahme der Mobilitätsplanung der Stadt Erlangen vom 21.10.2026',
  fussnote:
    'Stand: 30.11.2026 · Grundlage: Stellungnahme der Stadt vom 21.10.2026, Niederschrift der Ortsbeiratssitzung vom 23.10.2026 und Unterlagen aus unserer Akteneinsicht. Seitenangaben nach gedruckter Seitenzählung; Werte aus Zählblättern per Bildauswertung. <a href="/akteneinsicht">Mehr zur Akteneinsicht</a>',
  urteile: {
    recht:      { label: 'Da hat die Stadt recht',   icon: '✓', farbe: '#2f6b45', hell: '#e5f1e8' },
    einig:      { label: 'Hier sind wir uns einig',  icon: '=', farbe: '#1f6b67', hell: '#e1f0ef' },
    teils:      { label: 'Stimmt teilweise',         icon: '≈', farbe: '#14304f', hell: '#e6edf5' },
    bestaetigt: { label: 'Bestätigt unsere Kritik',  icon: '★', farbe: '#8a5a00', hell: '#fbf0d6' },
    anders:     { label: 'Sehen wir anders',         icon: '≠', farbe: '#b0102a', hell: '#fae9ec' },
    offen:      { label: 'Bleibt offen',             icon: '?', farbe: '#4a5361', hell: '#eceef2' }
  },
  tueren: [
    {
      nr: 1,
      titel: 'Zählungen „nur von begrenzter Relevanz“?',
      teaser: '8.500 prognostiziert, 1.000 gezählt',
      urteil: 'teils',
      lfd: [2],
      zitat: 'Aktuelle Zählungen sind nur von begrenzter Relevanz, da durch den Ausbau eine deutliche Steigerung prognostiziert wird.',
      kurz: 'Dass die Förderschwelle für die Zeit nach dem Ausbau gilt, wissen wir. Uns geht es um die Größe des Sprungs.',
      text: `<p>Ein guter Radweg zieht Radverkehr an, und die 2.000 Radfahrten pro Tag aus den Förderregeln sind eine Prognosegröße, kein heutiger Messwert. So haben wir das auch in unserer Unterlage geschrieben.</p>
<p>Heute werden auf dem Korridor und in Tennenlohe zwischen 500 und 1.000 Radfahrten pro Tag gezählt. Für den Abschnitt zwischen Tennenlohe und Erlangen-Süd geht die Planung von über 8.500 aus. Eine Prognose darf optimistisch sein. Wenn sie aber beim Acht- bis Siebzehnfachen der Messungen liegt, muss sie erklären, woher der Zuwachs kommen soll. Diese Erklärung fehlt in der Stellungnahme der Stadt.</p>`,
      belege: [
        'Unsere Unterlage für den Ortsbeirat, Stand 09.10.2026, S. 9',
        'Vorplanung (Erläuterungsbericht Lph 2, 14.02.2025), S. 16: „über 8.500 Radfahrenden am Tag“',
        'Dauerzählstelle Erlanger Straße (RZG003), Stadt Nürnberg: Jahresmittel 512–643 (2023–2026)'
      ]
    },
    {
      nr: 2,
      titel: 'Was in der Machbarkeitsstudie 2017 steht',
      teaser: 'Dort steht „mindestens 1.500“',
      urteil: 'anders',
      lfd: [5],
      zitat: 'Die breit angelegte Machbarkeitsstudie der Metropolregion (2017) sowie Verkehrsprognose im Zuge der Nutzen-Kosten-Analyse (NKA, 2021) gehen von einer deutlichen Überschreitung der 2000 Radfahrenden/Tag aus.',
      kurz: 'Für die Studie von 2017 finden wir diese Aussage nicht.',
      text: `<p>Wir haben die Machbarkeitsstudie nachgelesen. Für die Trasse Nürnberg–Erlangen nennt sie „durchgehend eine Belastung von mindestens 1.500 Radfahrenden/Tag“ und für die äußeren Abschnitte „im Einzugsbereich der Städte“ ein Potenzial von über 1.800. Genauere Zahlen gibt sie bewusst nicht an, „um Scheingenauigkeiten zu vermeiden“.</p>
<p>Von einer deutlichen Überschreitung der 2.000 steht dort nichts. Die hohen Werte von über 8.500 tauchen erst 2021 in der Nutzen-Kosten-Analyse auf. Falls wir eine Stelle übersehen haben, nennt uns die Stadt sie hoffentlich.</p>`,
      belege: [
        'Machbarkeitsstudie Radschnellverbindungsnetz Nürnberg – Fürth – Erlangen – Herzogenaurach – Schwabach (2017), S. 88 und S. 90',
        'Nutzen-Kosten-Analyse (VIA eG, 30.04.2021), S. 10'
      ]
    },
    {
      nr: 3,
      titel: 'Der Test an den Arcaden',
      teaser: 'Geprüft wird nicht der Zuwachs',
      urteil: 'anders',
      lfd: [4],
      zitat: 'Die Nullvariante (d.h. Entwicklung ohne Bau der RSV) rechnet im Bereich der DZS Nürnberger Straße, Höhe Arcaden, mit 5700 Radfahrenden im Jahr 2030. […] Daher besteht Grund zur Annahme, dass auch die Prognose des Mit-Falls wenigstens in der Größenordnung korrekt ist',
      kurz: 'Dass das Modell den heutigen Verkehr in der Innenstadt trifft, sagt wenig darüber, ob es den Zuwachs in Tennenlohe richtig schätzt.',
      text: `<p>Die Stadt vergleicht den Modellwert ohne Radschnellverbindung an der Zählstelle Nürnberger Straße mit der dortigen Zählung. Beides passt gut zusammen, das nehmen wir gern zur Kenntnis.</p>
<p>Nur sagt dieser Vergleich nichts über den Zuwachs, den die Radschnellverbindung bringen soll. Genau dieser Zuwachs macht in Tennenlohe aus heute 500 bis 1.000 Fahrten über 8.500. In der Nutzen-Kosten-Analyse kommt er aus drei Annahmen zustande: einer pauschalen Steigerung um 30 %, einer Verlagerung ausschließlich vom Auto und der Bündelung von Fahrten, die heute auf anderen Wegen unterwegs sind. Keine dieser Annahmen lässt sich an den Arcaden überprüfen.</p>`,
      belege: [
        'Nutzen-Kosten-Analyse (30.04.2021), S. 8–10',
        'Vorplanung, S. 16'
      ]
    },
    {
      nr: 4,
      titel: 'Spielt Nürnberg keine Rolle?',
      teaser: 'Die Prognose erwartet 4.800 bis 7.900 in Nürnberg',
      urteil: 'anders',
      lfd: [2],
      zitat: 'Erwartet wird zudem vor allem eine starke Nutzung zwischen ER und Tennenlohe (Universität, Gewerbegebiet, Siemenscampus), für die eine Messung in Nürnberg wenig Relevanz hat',
      kurz: 'Gefördert wird die ganze Verbindung, und auch für den Nürnberger Teil rechnet die Nutzen-Kosten-Analyse mit hohen Zahlen.',
      text: `<p>Für den Abschnitt zwischen Tennenlohe und Buch erwartet die Nutzen-Kosten-Analyse 5.500 bis 6.900 Radfahrten pro Tag, zwischen Buch und dem Nordring 4.800 bis 7.900. Die Dauerzählstelle der Stadt Nürnberg an der Erlanger Straße steht im Raum Buch, also mitten in diesem Korridor. Seit Juni 2023 misst sie im Jahresmittel 512 bis 643 Radfahrten pro Tag.</p>
<p>Eine Radschnellverbindung muss in der Regel mindestens 10 km lang sein, um gefördert zu werden. Der Erlanger Teil ist nach Angabe der Stadt rund 7 km lang. Ohne die Nürnberger Strecke gäbe es die Förderung also nicht, und deshalb zählen auch die Nürnberger Messwerte.</p>`,
      belege: [
        'Nutzen-Kosten-Analyse (30.04.2021), S. 10',
        'Eco-Counter der Stadt Nürnberg, Zählstelle RZG003, Tageswerte 13.06.2023–19.09.2026',
        'Verwaltungsvereinbarung Radschnellwege 2017–2030, Art. 3 Abs. 3 f'
      ]
    },
    {
      nr: 5,
      titel: 'Die stärksten Zählstellen der Region',
      teaser: 'Nürnberg und Fürth: höchstens 2.700 am Tag',
      urteil: 'teils',
      lfd: [3],
      zitat: 'Die Dürrenhofstraße ist zudem nicht die stärkste, sondern mit ca. 2600/Tag nur die zweitstärkste DZS in Nürnberg.',
      kurz: 'Die Rangfolge in Nürnberg ist für uns nicht der Punkt. Der Punkt ist, dass keine Zählstelle dort auch nur in die Nähe der Tennenloher Prognose kommt.',
      text: `<p>Nach den Zahlen der Stadt liegen die stärksten Zählstellen in Nürnberg am Plärrer und am Pegnitzradweg Richtung Fürth bei 2.300 und 2.700 Radfahrten pro Tag, die Dürrenhofstraße bei rund 2.600. In Fürth erreicht der Pegnitzradweg etwa 2.500. Wir sprechen deshalb von den stärksten innerstädtischen Zählstellen, nicht von einer einzelnen.</p>
<p>An der Sache ändert das nichts. Für Tennenlohe, einen Ortsteil am Stadtrand, werden über 8.500 Radfahrten pro Tag angenommen. Das ist mehr als das Dreifache dessen, was die stärksten Radachsen in Nürnberg und Fürth heute erreichen. Darüber liegen in der ganzen Region nur die Hauptachsen der Erlanger Innenstadt: Nürnberger Straße 4.100 bis 6.000, Wöhrmühle 3.900 bis 4.500.</p>`,
      belege: [
        'Stellungnahme der Stadt, Nr. 3 (Werte der Stadt)',
        'Eigene Auswertung Eco-Counter: Dürrenhofstraße 2025 im Mittel 2.236, Pegnitz-Radweg 2026 im Mittel 2.687'
      ]
    },
    {
      nr: 6,
      titel: 'Nikolaus: Die Zählungen in Tennenlohe',
      teaser: 'Schriftlich kein Wort, mündlich bestätigt',
      urteil: 'offen',
      lfd: [],
      zitat: null,
      ohneZitat: 'Nichts.',
      kurz: 'Alle Zählungen direkt an der geplanten Trasse liegen zwischen 500 und 1.000 Radfahrten pro Tag, auch die der Stadt. Die schriftliche Stellungnahme geht darauf nicht ein.',
      text: `<p>Wir haben zwischen Juli und Oktober 2026 siebenmal nach der FGSV-Methodik gezählt. An sonnigen Spitzentagen ergibt das hochgerechnet 800 bis 1.260 Radfahrten pro Tag, aufs Jahr umgerechnet rund 570. Auch die Stadt selbst hat Zahlen aus Tennenlohe:</p>
<ul>
<li>Knotenzählung am Wetterkreuz, 12.12.2024: im Leitensteig 133 Radfahrten in sechs Zählstunden</li>
<li>Begleitweg an der B4, 28.10.2025: 894 Radfahrten pro Tag</li>
<li>Verkehrsentwicklungsplan 2019: Branderweg rund 1.000 Radfahrten pro Tag</li>
</ul>
<p>In der schriftlichen Stellungnahme kommen diese Zahlen nicht vor. In der Ortsbeiratssitzung am 23. Oktober wurde die Stellungnahme der Stadt dann so zusammengefasst: Die Mobilitätsplaner „bestätigen die heutigen Werte von 570 R/d“, halten an einer Verachtfachung aber „nicht mehr unbedingt“ fest und gehen jetzt von einer Vervierfachung aus. Viermal 570 sind rund 2.300. Das läge nur knapp über der Förderschwelle von 2.000 und weit unter den 8.500, mit denen die Förderung begründet wurde. Welche Zahl gilt jetzt? Das würden wir gern schriftlich erfahren.</p>`,
      belege: [
        'Unsere Zählprotokolle, Juli bis Oktober 2026',
        'Zählblatt Knoten 907 vom 12.12.2024 (Akteneinsicht; Werte per Bildauswertung)',
        'Verkehrszählung der Stadt vom 28.10.2025 (Akteneinsicht)',
        'VEP Erlangen, Meilenstein F – Fuß- und Radverkehr (Dez. 2019), S. 88',
        'Niederschrift der Sitzung des Ortsbeirats Tennenlohe vom 23.10.2026, S. 3–4 (Zusammenfassung der Stellungnahme der Mobilitätsplanung)'
      ]
    },
    {
      nr: 7,
      titel: 'Langsam fahren auf der Schnellverbindung',
      teaser: '4,00 m, damit gebremst wird',
      urteil: 'bestaetigt',
      lfd: [10],
      zitat: 'nördlich der Herringstraße wird die Fahrbahn gezielt auf 4,00 m verschmälert, um die Radgeschwindigkeit zu dämpfen. Der Konflikt ist damit real',
      kurz: 'Das ist der Kern unserer Kritik, und die Stadt bestätigt ihn schriftlich.',
      text: `<p>Eine Radschnellverbindung soll zügiges Fahren mit durchschnittlich 20 bis 25 km/h ermöglichen. Im Branderweg plant die Stadt eine schmalere Fahrbahn und aufgepflasterte Streifen vor den Knotenpunkten, „insbesondere zur Senkung der Geschwindigkeit der Radfahrenden“. In der Ortsbeiratssitzung wurde die schmalere Breite sogar als Vorteil dargestellt, weil sie zur Geschwindigkeitsreduzierung beitrage.</p>
<p>In einer Wohnstraße ist Verkehrsberuhigung richtig, da sind wir uns mit der Stadt einig. Genau das ist aber das Problem der Ortsdurchfahrt: Verträglich wird sie erst, wenn der Radverkehr langsam fährt. Und dann ist sie keine Radschnellverbindung mehr.</p>`,
      belege: [
        'Vorplanung, S. 86–87',
        'Vorplanung, S. 10 (Anforderungen an den Standard)',
        'Verwaltungsvereinbarung Radschnellwege, Art. 3 Abs. 1',
        'Niederschrift der Sitzung des Ortsbeirats Tennenlohe vom 23.10.2026, S. 4'
      ]
    },
    {
      nr: 8,
      titel: 'Pedelecs',
      teaser: 'Mehr Nachfrage, und etwas schneller',
      urteil: 'teils',
      lfd: [8],
      zitat: [
        'Die zunehmende Verbreitung von Pedelecs sorgt für steigende Verkehrszahlen durch die Erschließung neuer Nutzergruppen.',
        '…und sind damit auf ebener Strecke in der Regel nicht schneller als nichtunterstützte Fahrräder'
      ],
      kurz: 'Dass Pedelecs mehr Menschen aufs Rad bringen, bestreiten wir nicht. Bei der Geschwindigkeit sehen wir es anders, und die eigene Planung der Stadt auch.',
      text: `<p>Pedelecs erschließen neue Nutzergruppen, und die Nutzen-Kosten-Analyse begründet ihre Steigerung ausdrücklich damit. Das spricht für mehr Nachfrage, nicht dagegen. Für uns gehört das Thema deshalb zur Sicherheit im Ortskern, nicht zur Prognose.</p>
<p>Dass Pedelecs „in der Regel nicht schneller“ seien als Fahrräder, deckt sich nicht mit den Messungen der Unfallforschung der Versicherer: Pedelec-Fahrende sind im Alltag im Schnitt etwa 2 km/h schneller unterwegs. Bei Unfällen mit Pedelecs wird häufiger „nicht angepasste Geschwindigkeit“ als Ursache vermerkt, 11 % gegenüber 8 %. Und die Stadt selbst hält die Radgeschwindigkeiten im Branderweg für so hoch, dass sie dort gezielt bremsen will (Türchen 7). Im Ortskern zählt nicht der Vergleich mit dem Auto, sondern der Unterschied zu Fußgängern und Schulkindern.</p>`,
      belege: [
        'Nutzen-Kosten-Analyse (30.04.2021), S. 8',
        'UDV-Forschungsbericht Nr. 27 „Pedelec-Naturalistic Cycling Study“ (2014); UDV-Forschungsbericht Nr. 81 „Unfallrisiko von Pedelec-Fahrer:innen“ (2022)',
        'Vorplanung, S. 86–87'
      ]
    },
    {
      nr: 9,
      titel: 'Rot am Wetterkreuz',
      teaser: 'StUB, Lkw, Bus und Radschnellweg an einer Ampel',
      urteil: 'offen',
      lfd: [21],
      zitat: 'Am Wetterkreuz und im Leitensteig werden erforderliche Begegnungsflächen und Signalisierung in der Planung berücksichtigt.',
      kurz: 'Berücksichtigt heißt noch nicht nachgewiesen. Wie lange Radfahrende am Wetterkreuz warten werden, weiß heute niemand.',
      text: `<p>Am Wetterkreuz kommt künftig vieles an einer Kreuzung zusammen. Die StUB biegt vom Reutleser Weg ins Wetterkreuz ab, direkt daneben entsteht die Haltestelle Tennenlohe Süd. Der Radschnellweg quert das Wetterkreuz an derselben Stelle und biegt gleich danach in den Leitensteig ab. Das Wetterkreuz ist eine Hauptverkehrsstraße mit Tempo 50, auf der Busse und Lieferverkehr fahren. Gegenüber liegt die Zufahrt zum Supermarkt, und Fußgänger brauchen Furten zur Haltestelle. Das alles soll eine Ampel regeln. Die Radfahrenden bekommen eine eigene Signalphase, die Zufahrt aus dem Reutleser Weg auch.</p>
<p>Gleich dahinter liegt die Einmündung in den Leitensteig, zu der regelmäßig Lkw fahren. Damit Lkw und Radverkehr aneinander vorbeikommen, nennt die Vorplanung drei Möglichkeiten: einen Eingriff in ein Privatgrundstück, eine Einbahnstraße oder eine zweite Ampel für den Leitensteig. Entschieden ist nichts davon. Wörtlich heißt es: „Für diese Detailuntersuchung des Wetterkreuzes ist eine Verkehrssimulation zu erstellen.“</p>
<p>Nach dem Maßstab, den die Stadt selbst übernommen hat, darf ein Radschnellweg innerorts höchstens 30 Sekunden pro Kilometer durch Anhalten und Warten verlieren. Für die gut einen Kilometer lange Ortsdurchfahrt sind das etwa 30 Sekunden insgesamt. Eine einzige längere Rotphase kann das aus unserer Sicht schon aufbrauchen. Der ADFC hat bei der Beschlussfassung 2025 ähnliche Fragen zu Protokoll gegeben: Wenn die StUB das Wetterkreuz quert, müssten Rechtsabbieger aus dem Reutleser Weg und geradeaus fahrende Radfahrende warten, und beide „stünden dann aber auf der RSV, weil sie keine eigene Aufstellfläche haben“. Wir bitten die Stadt, die Simulation vorzulegen, bevor die Trasse als standardgerecht gilt.</p>`,
      belege: [
        'Vorplanung, S. 81–82 (Knotenpunkt Wetterkreuz/Reutleser Weg/Leitensteig, Abbildung 29) und S. 10 (Verlustzeiten)',
        'Verwaltungsvereinbarung Radschnellwege, Art. 3 Abs. 1 b (Knotenpunkte mit keinen oder nur geringen Wartezeiten)',
        'Beschluss 613/335/2025, UVPA 24.06.2025, Protokollvermerk, S. 7',
        'Stellungnahme der Stadt, Nr. 21'
      ]
    },
    {
      nr: 10,
      titel: 'Standard ist mehr als Breite',
      teaser: 'Wartezeiten, Trennung, Tempo',
      urteil: 'anders',
      lfd: [24],
      zitat: 'Neben der Ausbaubreite existieren jedoch noch weitere Merkmale, die erfüllt sein müssen.',
      kurz: 'Das stimmt. Dann muss es aber für die Ortsdurchfahrt genauso gelten wie für die Alternative an der B4.',
      text: `<p>Diesen Satz richtet die Stadt gegen die Führung entlang der B4. Bei ihrer eigenen Trasse rechnet sie dagegen nur mit der Breite, wenn sie auf „knapp 200 m“ Unterschreitung kommt. Zum Standard gehören nach der Verwaltungsvereinbarung aber auch Knotenpunkte mit keinen oder nur geringen Wartezeiten und die Trennung von anderen Verkehrsarten, die regelmäßig zu erwarten sind. Die Vorplanung übernimmt außerdem Verlustzeiten von höchstens 30 Sekunden pro Kilometer innerorts.</p>
<p>Offen sind in Tennenlohe die Wartezeiten an der Ampel am Wetterkreuz (Türchen 9) und die Trennung vom Fußverkehr. Am Reutleser Weg sollen sich Rad- und Fußverkehr auf rund 720 m eine Fahrradstraße teilen, „mit Freigabe für den Fußverkehr“. Wer den Standard misst, muss das mitzählen.</p>`,
      belege: [
        'Verwaltungsvereinbarung Radschnellwege, Art. 3 Abs. 1 b und c',
        'Vorplanung, S. 10 und S. 80–82'
      ]
    },
    {
      nr: 11,
      titel: 'Die engsten 200 Meter',
      teaser: '2,55 m Radweg, Fußweg über den Bahnsteig',
      urteil: 'offen',
      lfd: [13],
      zitat: 'Die Länge des Abschnitts von Wetterkreuz bis SV Tennenlohe beträgt 1,15 km, davon wird der Standard lediglich auf knapp 200 m unterschritten.',
      kurz: 'Die 200 Meter stimmen. Was dort geplant ist, steht nicht in der Stellungnahme.',
      text: `<p>Die „knapp 200 m“ liegen in der Sebastianstraße zwischen Branderweg und Heuweg. Dort soll der Radverkehr in beide Richtungen auf einem Radweg von knapp 3,00 m fahren, die Standardbreite wären 4,00 m. An der Kreuzung mit der Straße An der Wied wird er „aufgrund der Flächenverhältnisse auf 2,55 m verengt“. Der Grund sind die Bäume am Löschweiher und am Skulpturenpark. Dass sie stehen bleiben sollen, finden wir richtig.</p>
<p>Für einen eigenen Gehweg reicht der Platz dort allerdings nicht mehr. Vor dem Heuweg entsteht die StUB-Haltestelle Tennenlohe Nord, und „aufgrund des beengten Straßenquerschnitts wird der Fußverkehr in diesem Bereich über die Haltestelle geführt“. Wer hier zu Fuß geht, geht künftig über den Bahnsteig.</p>
<p>In der Ortsbeiratssitzung am 23. Oktober hieß es in der Zusammenfassung der städtischen Stellungnahme, die Gehwegbreite von 2 bis 2,5 m werde „durchgehend eingehalten“. Für die Sebastianstraße beschreibt die Vorplanung etwas anderes, und im Branderweg nördlich der Herringstraße bleibt die Ostseite ganz ohne Gehweg (Türchen 13). Die Engstelle von 2,55 m erwähnt die Stellungnahme nicht. Laut Beschlussvorlage wird „geprüft, ob es Möglichkeiten zur Verbreiterung gibt“. Das Ergebnis würden wir gern erfahren.</p>`,
      belege: [
        'Vorplanung, S. 89–90',
        'Beschlussvorlage 613/335/2025 (UVPA, 24.06.2025), S. 3',
        'Niederschrift der Sitzung des Ortsbeirats Tennenlohe vom 23.10.2026, S. 4',
        'Stellungnahme der Stadt, Nr. 13'
      ]
    },
    {
      nr: 12,
      titel: 'Hofeinfahrten an der Schnellverbindung',
      teaser: 'Nicht alle gleich, aber alle ein Risiko',
      urteil: 'teils',
      lfd: [12],
      zitat: [
        'Grundstückszufahrten, untergeordnete Einmündungen und Kreuzungen sind hinsichtlich Konfliktschwere unterschiedlich zu bewerten.',
        'Im Branderweg ist die ostseitige Markierung zudem explizit von den Grundstückszufahrten abgerückt, um genügend Abstand und einen Sicherheitsraum zu schaffen.'
      ],
      kurz: 'Eine Hofeinfahrt ist keine Kreuzung, das stimmt. Ein Sicherheitsrisiko bleiben die Einfahrten trotzdem, und die Stadt weiß das offensichtlich.',
      text: `<p>Auf 1,1 km liegen nach unserer Videodokumentation 36 private Ein- und Ausfahrten sowie 8 Einmündungen und Querungen. Wir zählen beides getrennt, denn eine Hofeinfahrt wiegt anders als eine Kreuzung.</p>
<p>Leicht wiegen die Einfahrten deshalb nicht. Sie wurden für eine ruhige Wohnstraße angelegt, nicht für eine Radschnellverbindung. Wer rückwärts ausparkt, sieht den Querverkehr oft erst, wenn das Auto schon auf der Fahrbahn steht, erst recht hinter Hecke, Zaun oder einem parkenden Auto. Wer vorwärts herausfährt, sitzt rund zwei Meter hinter der Stoßstange; die Front steht schon in der Trasse, bevor man zur Seite schauen kann. Und weil in einer Fahrradstraße in beide Richtungen gefahren wird, muss man nach beiden Seiten schauen. Die geplanten 0,5 bis 1,0 m Abstand zwischen Radmarkierung und Grundstücken auf der Ostseite des Branderwegs halten wir dafür nicht für ausreichend.</p>
<p>Nimmt man die Prognose der Stadt ernst, kommen in der Morgenspitze an jeder Einfahrt etwa alle fünf Sekunden Radfahrende vorbei, bei Tempo 25 mit rund sieben Metern pro Sekunde. Stimmt die Prognose, ist das Risiko an 36 Einfahrten erheblich. Stimmt sie nicht, fehlt die Grundlage der Förderung. Dass die Stadt die Markierung eigens von den Zufahrten abrückt, zeigt, dass sie das Problem kennt.</p>`,
      belege: [
        'Eigene Videodokumentation der Trasse',
        'Vorplanung, S. 87 (Schutzstreifen 0,50–1,0 m, fehlender Gehweg auf der Ostseite) und S. 16 (Prognose über 8.500 zwischen Tennenlohe und Erlangen-Süd)',
        'Eigene Rechnung: rund 8 % des Tagesverkehrs in der Spitzenstunde, abgeleitet aus unserer Zählung im Leitensteig am 27.07.2026 (201 Radfahrten zwischen 7 und 9 Uhr bei hochgerechnet rund 1.256 am Tag)',
        'Stellungnahme der Stadt, Nr. 12'
      ]
    },
    {
      nr: 13,
      titel: 'Neue Gehwege, einfacherer Knoten',
      teaser: 'Verbesserungen für den Ort, mit einer Lücke',
      urteil: 'teils',
      lfd: [11, 16],
      zitat: [
        'Die Planung sieht keine gemeinsame Führung von Fuß- und Radverkehr im Ortskern vor.',
        'Erhöhung der allgemeinen Verkehrssicherheit durch Vereinfachung des aktuell 5-armigen Knotenpunkts Sebastianstraße/Branderweg'
      ],
      kurz: 'Breitere Gehwege und ein übersichtlicherer Knoten an der Kirche sind gut für den Ort. Dafür bräuchte es aber keine Radschnellverbindung.',
      text: `<p>Gehwege mit 2 bis 2,5 m Breite, ein neuer Gehweg am Hutgraben und ein einfacherer Knoten an der Kirche: Das sind Verbesserungen, die wir gern sehen.</p>
<p>Zwei Dinge gehören dazu. Erstens bleibt im Branderweg nördlich der Herringstraße die Ostseite auch künftig ohne Gehweg; dort gibt es nur einen 0,5 bis 1,0 m breiten Schutzstreifen zwischen Radmarkierung und Grundstücken. Zweitens hat die Stadt einen baulichen Gehweg im Branderweg schon 2019 in ihrem Verkehrsentwicklungsplan vorgeschlagen, lange vor der Radschnellverbindung. Bessere Gehwege lassen sich auch ohne sie bauen. Wenn die Stadt zu schmale Gehwege in Tennenlohe saniert, hat sie unsere volle Unterstützung.</p>`,
      belege: [
        'Vorplanung, S. 87',
        'VEP Erlangen, Meilenstein F – Fuß- und Radverkehr (Dez. 2019), S. 88: „Vorgeschlagen wird die Anlage eines baulichen Gehweges.“',
        'Unsere Unterlage für den Ortsbeirat, S. 16'
      ]
    },
    {
      nr: 14,
      titel: 'Schulweg, Spielplatz, Querungen',
      teaser: 'Berücksichtigt, aber die Uhrzeit bleibt',
      urteil: 'teils',
      lfd: [18, 14, 33],
      zitat: [
        'Der Schulweg wurde in der Planung ausdrücklich berücksichtigt. Der Branderweg ist als Schulwegeachse benannt',
        'Zukünftig ein separater Gehweg und autofrei: deutliche Verbesserung zum Bestand!',
        'Die Kfz-Erschließung kann über Lachnerstraße und Heuweg erfolgen, die für Durchgangsverkehr besser geeignet sind.'
      ],
      kurz: 'Gut, dass Schulweg und Spielplatz in der Planung vorkommen. Die eigentliche Frage bleibt: Die Kinder queren die Trasse genau dann, wenn die Pendler fahren, und es werden mehr.',
      text: `<p>Geplant sind ein besserer Gehweg, eine klarere Führung, eine Aufpflasterung am Knoten „Im Gässla“ und am Spielplatz ein eigener Gehweg ohne Autoverkehr. Für den Branderweg im Landschaftsschutzgebiet am Hutgraben ließ die Vorplanung noch drei Varianten offen, zwei davon autofrei. Wenn die Stadt sich für eine davon entschieden hat, freut uns das.</p>
<p>Die Kinder queren die Trasse aber nicht nur am Spielplatz und im Branderweg. Im Leitensteig treffen Turmhügelweg, Falknersweg und Staudenweg auf die Strecke. Werktags zwischen etwa 7:30 und 8:15 Uhr sind die Grundschulkinder aus Hutgraben und Lannersberg unterwegs, und genau dann ist auch der Pendlerradverkehr am stärksten. Die Stadt kennt das Problem: Ihr Verkehrsentwicklungsplan von 2019 nennt den Branderweg eine wichtige Fußverbindung für Schulkinder und hält fest, dass beim Stadtspaziergang „Konflikte mit schnellem Radverkehr“ genannt wurden, damals bei rund 1.000 Radfahrten am Tag. In der Bewertungsmatrix, mit der die Trasse ausgewählt wurde, gibt es trotzdem kein Kriterium für Schulwege.</p>
<p>Dazu kommt, dass der Verkehr zunimmt. Auf der rund 5.700 m² großen Freifläche an der Herringstraße ist Bebauung zu erwarten, direkt am Knoten, an dem die Radschnellverbindung Vorfahrt bekommen soll. Die Stadt sieht darin ein Argument für die Radschnellverbindung. Neue Nachbarn bedeuten aber auch mehr Autos, mehr Fußgänger und wahrscheinlich mehr Schulkinder an der Trasse. Dass die Autos über Lachnerstraße und Heuweg fahren, ist nach unserem Kenntnisstand nicht festgelegt; die Stadt schreibt „kann“. Die Vorplanung behandelt die Siedlungsentwicklung nur pauschal. Geplant werden muss für den Verkehr von morgen, nicht für den von heute.</p>`,
      belege: [
        'Vorplanung, S. 25 und S. 84 (Schulwegeachse), S. 85 (Bevorrechtigung am Knoten Herringstraße/Branderweg), S. 48 (Siedlungsentwicklung: „keine nennenswerten Unterschiede“ zwischen den Varianten)',
        'VEP Erlangen, Meilenstein F – Fuß- und Radverkehr (Dez. 2019), S. 87–88',
        'Vorplanung, S. 40 (Tabelle 4: Bewertungskriterien)',
        'Stellungnahme der Stadt, Nr. 33; unsere Unterlage für den Ortsbeirat, Kap. 7.1',
        'Querungen im Leitensteig: eigene Ortskenntnis und Videodokumentation'
      ]
    },
    {
      nr: 15,
      titel: 'StUB und Radschnellweg: Partner oder Konkurrenz?',
      teaser: 'In der Radprognose fehlt die StUB',
      urteil: 'teils',
      lfd: [6],
      zitat: 'Radwege profitieren von Schienenverkehr auf dem selben Korridor (=regelmäßiges Zusammentreffen an den SPNV-Haltepunkten mit der Radtrasse, nicht zwingend konstant räumlich nebeneinanderliegende Führung)',
      kurz: 'Dass sich Rad und Stadtbahn ergänzen, bestreiten wir nicht. Gefragt hatten wir aber, ob die StUB in der Prognose steckt. Nach der eigenen Methodenbeschreibung steckt sie nicht drin.',
      text: `<p>Die Stadt nennt gute Beispiele für das Miteinander: morgens das Rad in der Bahn mitnehmen, abends zurückradeln, bei Regen oder einer Panne umsteigen. Das sehen wir genauso, und Abstellanlagen an den Haltestellen sind dafür genau richtig.</p>
<p>Unsere Frage war eine andere: Ist die StUB in der Prognose von über 8.500 Radfahrten berücksichtigt? Die Antwort steht in der Nutzen-Kosten-Analyse selbst. Die Radnachfrage für 2030 ist dort die Radmatrix des Modells von 2015, pauschal um 30 % erhöht. Außerdem wurde „ausschließlich von einer Verlagerung vom Pkw- zum Radverkehr ausgegangen“. Die StUB gab es 2015 nicht, und ein Wechsel zwischen Rad und Stadtbahn kommt in der Rechnung nicht vor. Die Vorplanung schreibt zwar, bei der Planung sei „stets der Planfall mit StUB angenommen“ worden, hat die Radprognose aber ohne neue Berechnung übernommen.</p>
<p>Ein zweiter Punkt kommt dazu. Die StUB wirbt auch um Autofahrer. Wer vom Auto in die Bahn wechselt, wechselt nicht mehr aufs Rad. Gerade aus diesen Autofahrten leitet die Analyse aber Zuwachs und Nutzen des Radschnellwegs ab. Ob diese Fahrten um die künftigen Fahrgäste der StUB bereinigt sind, geht aus der Analyse nicht hervor. Und die Beispiele der Stadt beschreiben genau den Effekt, der fehlt: An Regentagen, im Winter oder nach einer Panne fährt ein Teil der Pendler mit der StUB statt mit dem Rad. Die Förderschwelle von 2.000 Radfahrten ist ein Jahresmittel, jeder dieser Tage zählt mit. Wir bitten die Stadt, die Prognose um die StUB zu ergänzen.</p>`,
      belege: [
        'Nutzen-Kosten-Analyse (30.04.2021), S. 8–9: Radmatrix 2030 = Analysematrix 2015, „relationsunabhängig“ skaliert; „ausschließlich von einer Verlagerung vom Pkw- zum Radverkehr ausgegangen“. Die StUB wird in der Analyse nicht genannt',
        'Nutzen-Kosten-Analyse (30.04.2021), S. 11–12: Nutzen aus „eingesparten Pkw-Kilometern“ (28,6 Mio. pro Jahr) „in Folge des Umstiegs auf das Fahrrad“',
        'Vorplanung, S. 14 und S. 15–16',
        'Verwaltungsvereinbarung Radschnellwege, Art. 3 Abs. 3 d (DTV Rad)'
      ]
    },
    {
      nr: 16,
      titel: 'Gebaut wird nach 2030. Mit welchem Geld?',
      teaser: 'Für den Bau gibt es noch keine Förderzusage',
      urteil: 'offen',
      lfd: [23],
      zitat: 'Laut Förderbescheid ist bis 2030 die Ausführungsplanung abzuschließen - eine Bauförderung wird (wie bei allen Projekten) erst nach Antrag der Planung zu dann gültigen Förderprogrammen gestellt.',
      kurz: 'Gefördert ist bisher die Planung. Ob und wie der Bau gefördert wird, entscheidet sich erst nach 2030.',
      text: `<p>Das hatten wir vorher nicht gewusst, und es ändert einiges. Das Bundesprogramm für Radschnellwege stellt Geld „zum Bau“ bis Ende 2030 bereit; nach dem 31.12.2030 darf nichts mehr ausgezahlt werden. Wird erst danach gebaut, braucht es ein anderes Programm. Welche Standards dann gelten, welche Förderquote es gibt und wie viel die Stadt selbst tragen muss, kann heute niemand sagen.</p>
<p>Der Landkreis Ebersberg ist bei seiner Radschnellverbindung davon ausgegangen, dass sie innerhalb des Förderzeitraums fertig sein muss. In der Ortsbeiratssitzung am 23. Oktober wurde aus dem Stadtrat außerdem darauf hingewiesen, dass der Abruf der Förderung von der Haushaltslage der Stadt abhängen werde. Wir bitten die Bewilligungsbehörde, die Frage der Bauförderung für Erlangen zu klären.</p>`,
      belege: [
        'Verwaltungsvereinbarung Radschnellwege, Art. 1 Abs. 1 und Art. 8 Abs. 4',
        'Landkreis Ebersberg, Sitzungsvorlage 2026/0093 vom 17.09.2026, S. 2',
        'Niederschrift der Sitzung des Ortsbeirats Tennenlohe vom 23.10.2026, S. 4'
      ]
    },
    {
      nr: 17,
      titel: 'Was bei einem Scheitern passiert',
      teaser: 'Rückzahlung: „soweit korrekt“',
      urteil: 'bestaetigt',
      lfd: [24],
      zitat: 'Bei Nichterreichen des Förderziels ist die Förderung verzinst zurückzuzahlen, soweit korrekt.',
      kurz: 'Die Stadt bestätigt, dass Fördergeld zurückgezahlt werden muss, wenn das Förderziel verfehlt wird.',
      text: `<p>Nach der Verwaltungsvereinbarung sind Finanzhilfen zurückzuzahlen, wenn geförderte Maßnahmen die Voraussetzungen nicht erfüllen oder nicht gebaut werden. Was das in der Praxis heißt, zeigt Markt Schwaben. Dort sind 123.000 € Planungskosten angefallen. Bereits ausgezahlte Bundesmittel von 58.000 € sollen voraussichtlich zurückgezahlt werden, weil die Radschnellverbindung in der geplanten Form nicht gebaut werden kann.</p>
<p>Die Planung zwischen Nürnberg und Erlangen fördert der Bund nach seiner Mitteilung mit rund 1,1 Mio. €. Umso wichtiger ist eine Trasse, deren Förderfähigkeit nicht an einer einzelnen Ortsdurchfahrt hängt.</p>`,
      belege: [
        'Verwaltungsvereinbarung Radschnellwege, Art. 8 Abs. 1',
        'Landkreis Ebersberg, Sitzungsvorlage 2026/0093, S. 2',
        'Pressemitteilung des Bundesverkehrsministeriums vom 02.12.2021'
      ]
    },
    {
      nr: 18,
      titel: 'Markt Schwaben',
      teaser: 'Was in der Sitzungsvorlage steht',
      urteil: 'teils',
      lfd: [27],
      zitat: 'Die RSV München-Markt Schwaben ist nach Auskunft von Beteiligten aus dem LK München weiterhin in Planung, lediglich der LK Markt Schwaben hat sich zurückgezogen.',
      kurz: 'Die Stadt beruft sich auf mündliche Auskünfte. Die öffentliche Sitzungsvorlage des Landkreises beschreibt die Lage anders.',
      text: `<p>Ob Stadt und Landkreis München ihre Planung förmlich beendet haben, wissen wir nicht. Fest steht: Der Landkreis Ebersberg, zu dem Markt Schwaben gehört, verfolgt seinen Abschnitt nicht mehr als Radschnellweg.</p>
<p>Seine Sitzungsvorlage vom 17.09.2026 geht aber über den eigenen Landkreis hinaus: „Eine ähnliche Situation ergibt sich jeweils in Stadt und Landkreis München, hier können ebenfalls die geplanten Abschnitte nicht umgesetzt werden“. Als Gründe nennt sie vor allem das inzwischen konkretisierte Regelwerk und die Engstellen in den Ortsdurchfahrten. Die Empfehlung fiel „nach intensiver Abstimmung mit dem Bund, dem Bayerischen Verkehrsministerium sowie der Regierung von Oberbayern“. Der Fördergeber nimmt den Standard also ernst, und das sollte Erlangen auch tun.</p>`,
      belege: [
        'Landkreis Ebersberg, Sitzungsvorlage 2026/0093 vom 17.09.2026, S. 1–2',
        'Münchner Merkur, 25.09.2026'
      ]
    },
    {
      nr: 19,
      titel: 'Die Variante an der B4',
      teaser: 'Letzter Platz trotz Bestnote',
      urteil: 'teils',
      lfd: [28],
      zitat: 'Die Bewertung ist die schlechteste Gesamtbewertung im entsprechenden Abschnitt.',
      kurz: 'Formal stimmt das. Die Teilnoten zeigen, wie der letzte Platz zustande kommt.',
      text: `<p>Die Variante 2.3 entlang von StUB und B4 liegt in der Bewertungsmatrix der Stadt auf dem letzten von vier Plätzen. Gleichzeitig erfüllt sie den Standard zu 100 %, hat bei den Konflikten im Verkehrssystem die Bestnote und ist mit 895 m die kürzeste Variante. Abgewertet wird sie bei Umwelt und Kosten. Diese Nachteile gibt es, das bestreiten wir nicht.</p>
<p>Die Rangfolge hängt aber an der Gewichtung. Umwelt und Kosten zählen im Stadtraum mit je 25 % der Gesamtnote. Konflikte mit dem Fußverkehr zählen mit 5 %, Konflikte mit fahrenden und parkenden Autos zusammen mit weiteren 5 %. Ein Kriterium für Schulwege gibt es nicht.</p>
<p>Genau diese Konflikte prägen aber den Alltag in der Ortsdurchfahrt, und zwar zur Hauptverkehrszeit der Radpendler. Morgens sind die Schulkinder unterwegs, morgens und abends fahren die Anwohner aus ihren Einfahrten und Garagen oder wollen hinein. Bei unserer Zählung im Branderweg waren zwischen 17 und 19 Uhr 210 Radfahrende und 115 Autos unterwegs. In diesen Punkten bekommt die Ortsdurchfahrt auch in der Matrix die schlechteren Noten: Fußverkehr 2,2, fahrende Autos 2,8, parkende Autos 2,5, während die Variante an der B4 bei den Konflikten insgesamt eine 1,0 hat. Nur fällt das bei diesem Gewicht kaum ins Gewicht. Die Förderregeln verlangen, Abstriche vom hohen Standard „möglichst zu vermeiden“. Ob eine Gewichtung, bei der die konfliktärmste Variante mit vollem Standard verliert, dazu passt, sollte geprüft werden.</p>`,
      belege: [
        'Bewertungsmatrix U21.1 (20.11.2024)',
        'Vorplanung, S. 40 (Tabelle 4): im Stadtraum Infrastruktur 50 %, darin Fußverkehr 10 %, fließender und ruhender Kfz-Verkehr je 5 %; Umwelt 25 %; Kosten 25 %',
        'Unsere Zählung Branderweg 7 vom 28.07.2026, 17–19 Uhr (Unterlage für den Ortsbeirat, Anhang A.2)',
        'Verwaltungsvereinbarung Radschnellwege, Präambel, Grundsatz III'
      ]
    },
    {
      nr: 20,
      titel: 'Mehr Konflikte, längere Umwege?',
      teaser: 'Die Matrix der Stadt sagt das Gegenteil',
      urteil: 'anders',
      lfd: [12, 24],
      zitat: [
        'Die geprüften Alternativen bringen zudem weitere und z.T. schwerwiegendere Konflikte mit Straßenbahn und Schwerverkehr.',
        'Neben dem Umwegefaktor (der bei der Ortsumfahrung deutlich zu groß ausfallen würde)'
      ],
      kurz: 'Für die Führung entlang von StUB und B4, die wir vorschlagen, steht in der Bewertungsmatrix der Stadt das Gegenteil.',
      text: `<p>In der Matrix hat die Variante entlang von StUB und B4 bei den Konflikten im Verkehrssystem die Note 1,0, die beste im Abschnitt. Die gewählte Ortsdurchfahrt hat eine 1,8. Und mit 895 m ist die B4-Variante kürzer als die Ortsdurchfahrt mit 943 m. Einen Umweg gibt es also nicht. Vielleicht meint die Stadt andere Alternativen, die sie geprüft hat; dann wäre gut zu erfahren, welche.</p>
<p>Auch die Einwände Neuversiegelung und fehlende soziale Kontrolle überzeugen uns nur zum Teil. Nördlich von Tennenlohe plant die Stadt selbst eine neue Trasse „parallel zur StUB durch die Brucker Lache“, also durch den Wald. Und die Ortsdurchfahrt führt rund 200 m durch das Landschaftsschutzgebiet am Hutgraben und braucht dort ein neues Bauwerk.</p>`,
      belege: [
        'Bewertungsmatrix U21.1 (20.11.2024)',
        'Vorplanung, S. 84–85 und S. 91'
      ]
    },
    {
      nr: 21,
      titel: 'Homeoffice, auch an der Uni',
      teaser: 'FAU: 83 % der Beschäftigten können von zu Hause arbeiten',
      urteil: 'anders',
      lfd: [7],
      zitat: [
        'Zweitens, ein großer Verkehrserzeuger ist die Universität, die von HO nicht im selben Maße betroffen ist.',
        'Drittens, selbst mit einem unterstellten Rückgang durch die Pandemie wird die Senkung durch die ebenfalls pandemiebedingt erfolgte Verschiebung zum Radverkehr kompensiert (ComCost-Studie der Frankfurt Univ. of applied Sciences).'
      ],
      kurz: 'Das Verkehrsmodell bildet Homeoffice nicht ab, das ist unstrittig. Die Zahlen der Universität und die zitierte Studie sprechen eher gegen die Annahmen der Stadt.',
      text: `<p><strong>Die Universität.</strong> Die FAU hat Ende 2023 rund 4.900 Studierende und Beschäftigte zu ihrer Mobilität befragt. Nach ihrem Mobilitätskonzept dürfen Beschäftigte grundsätzlich die Hälfte ihrer Arbeitszeit im Homeoffice arbeiten. 83 % der befragten Beschäftigten können ihre Tätigkeit auch von zu Hause ausüben, und „fast zwei Drittel“ tun das jede Woche. Bundesweit konnten 2023 rund 42 % der Erwerbstätigen teilweise von zu Hause arbeiten. Die beiden Befragungen sind nicht eins zu eins vergleichbar, die Größenordnung ist aber deutlich.</p>
<p>Montags bis donnerstags sind nur 70 bis 80 % der Studierenden und Beschäftigten an ihrem Hauptstandort, freitags etwa die Hälfte. Eine Anwesenheitspflicht gibt es nur dort, wo sie zwingend ist, etwa bei Laboreinweisungen. Digitale Lehrveranstaltungen nennt die FAU selbst „das Pendant zum Homeoffice“ für Studierende. Wie viele Vorlesungen online oder als Aufzeichnung laufen, beziffert sie nicht. Der größte Standort ist die Technische Fakultät im Erlanger Süden. Die Universität ist nach ihren eigenen Zahlen eher stärker vom Homeoffice geprägt als der Durchschnitt, nicht schwächer.</p>
<p><strong>Die zitierte Studie.</strong> Die Pressemitteilung zur ComCost-Auswertung vom 13.01.2026 trägt den Titel „Mehr Homeoffice, weniger Wege und längere Pendelzeiten nach Pandemie“. Die Zahl der Pendelwege sank bundesweit von „rund 42 Millionen pro Tag“ auf „etwa 37 Millionen“. Der Anteil des Rads am Pendeln ist gestiegen, ebenso die mit dem Rad gefahrenen Kilometer. Die Zahl der Radpendelwege ist aber leicht gesunken, von 5,4 auf 5,2 Millionen pro Tag. Für die Förderschwelle zählen Fahrten, nicht Anteile. Dass der Rückgang kompensiert werde, steht weder im Projektbericht noch in der Pressemitteilung.</p>
<p><strong>Siemens.</strong> Auch den Siemens-Campus nennt die Stadt als großen Verkehrserzeuger. Siemens hat 2020 angekündigt, mobiles Arbeiten an zwei bis drei Tagen pro Woche zum Standard zu machen. In Deutschland regelt das seit 2021 eine Gesamtbetriebsvereinbarung: im Schnitt zwei bis drei Tage pro Woche, höchstens die Hälfte der Arbeitszeit, freiwillig. Im August 2025 erklärte das Unternehmen, es habe keine Absicht, daran etwas zu ändern. Wie stark das alles die Pendelwege nach Erlangen-Süd verändert, sollte eine Prognose beziffern, statt es zu unterstellen.</p>`,
      belege: [
        'FAU, Fokuskonzept Mobilität (Green Office, veröffentlicht 12/2024), S. 24, 28, 30–31 und 60; Befragung vom 04.–22.12.2023 mit 3.121 Studierenden und 1.793 Beschäftigten',
        'Pressemitteilung der Frankfurt University of Applied Sciences vom 13.01.2026 (idw), Projekt ComCost',
        'Frankfurt University of Applied Sciences: Zahlen und Fakten zum Pendeln vor und nach der Pandemie (Projektbericht ComCost, 2025), S. 2, 12 und 13 (Tab. 3)',
        'Siemens, Pressemitteilung vom 16.07.2020; IG Metall, „Wie Siemens Homeoffice nach der Pandemie regelt“ (14.03.2022): Gesamtbetriebsvereinbarung „MobileWorking im NewNormal“ (2021); Fränkischer Tag, 25.08.2025 (Auskunft des Unternehmens)',
        'Mobilität in Deutschland 2023: Radanteil 11 % der Wege, stabil gegenüber 2017'
      ]
    },
    {
      nr: 22,
      titel: 'Wie alt ist das Modell?',
      teaser: 'Die Prognose rechnet mit dem Jahr 2015',
      urteil: 'teils',
      lfd: [9],
      zitat: 'Der Schwerpunkt bei den Modellfortschreibungen lag bei der Aktualisierung der Strukturdaten',
      kurz: 'Einzelne veraltete Betriebe im Modell sind nicht der Kern. Der Kern ist, dass die Prognose gar nicht auf der Fortschreibung beruht, die die Stadt verteidigt.',
      text: `<p>Ob ein einzelner Betrieb im Modell noch existiert, ist weniger wichtig als die Einwohner- und Beschäftigtenzahlen. Insofern ist der Hinweis auf aktualisierte Strukturdaten richtig.</p>
<p>Die Fortschreibung, von der die Stadt spricht, stammt allerdings von 2023 und hat das Analysejahr 2019. Die Potenzialprognose der Nutzen-Kosten-Analyse, mit der die Förderung begründet wurde, beruht auf einem Modell mit dem Analysejahr 2015. Für die Trassenentscheidung 2025 wurde „auf eine erneute Verkehrsmodellierung verzichtet“. Der BASt-Leitfaden, nach dem solche Analysen erstellt werden, empfiehlt ein Analysejahr aus den vergangenen vier bis fünf Jahren und nennt ausdrücklich auch „Einkaufs- und Freizeiteinrichtungen“ als zu prüfende Veränderungen. Zwischen 2015 und der Trassenentscheidung liegen zehn Jahre.</p>`,
      belege: [
        'Nutzen-Kosten-Analyse (30.04.2021), S. 7',
        'Modelldokumentation DO_2129 (Entwurf 21.07.2023)',
        'Vorplanung, S. 15–16',
        'BASt-Leitfaden Potenzialanalyse und Nutzen-Kosten-Analyse (2019), S. 11'
      ]
    },
    {
      nr: 23,
      titel: 'Der Faktor 5,4',
      teaser: 'Für welche Trasse gilt er?',
      urteil: 'offen',
      lfd: [5, 25],
      zitat: 'Die NKA und der darin errechnete Kosten-Nutzen-Index (NKI) von 5.4, d.h. der Nutzen übersteigt die Kosten um mehr als das fünffache, sind die für die Förderfähigkeit der Planung maßgeblichen Werte.',
      kurz: 'Der Wert stammt von 2021 und wurde für die 2025 beschlossene Trasse nicht neu berechnet.',
      text: `<p>Die Nutzen-Kosten-Analyse gibt es in zwei Fassungen: vom März 2021 mit 4,82 und vom April 2021 mit 5,40. Die Vorplanung von 2025 nennt den Wert 4,82. Die Kosten darin stammen aus der Machbarkeitsstudie von 2017 und wurden nur an die Baupreise angepasst. Das Kapitel zur Wirtschaftlichkeit in der Vorplanung ist leer und soll noch „ergänzt“ werden.</p>
<p>Die Stadt schreibt, eine Führung um den Ort würde den Wert „deutlich“ verschlechtern. In den Unterlagen, die wir einsehen konnten, ist das nicht berechnet. Bei einem Verhältnis um 5 entscheidet die Trassenwahl auf einem Kilometer kaum über die Förderfähigkeit. Entscheidend sind der Standard und die Zahl der Radfahrenden.</p>`,
      belege: [
        'Nutzen-Kosten-Analyse, Fassungen vom 23.03.2021 und 30.04.2021, jeweils S. 14–15',
        'Vorplanung, S. 14 und S. 58'
      ]
    },
    {
      nr: 24,
      titel: 'Was uns verbindet',
      teaser: 'Bessere Radwege rund um Tennenlohe, wenn das Geld reicht',
      urteil: 'einig',
      lfd: [30, 34],
      zitat: [
        'Parkhäuser und Park+Ride sind am StUB-Halt in Reutles, direkt an der Stadtgrenze ohnehin geplant.',
        'Diese Planungen […] werden unabhängig davon weiterverfolgt und umgesetzt, wenn es der städtische Haushalt zulässt.'
      ],
      kurz: 'Bei den Alltagsradwegen um Tennenlohe sind wir uns mit der Stadt einig. Gebaut werden sie aber nur, „wenn es der städtische Haushalt zulässt“. Und genau diesen Haushalt würde die Radschnellverbindung auf Jahrzehnte belasten.',
      bilanz: true,
      text: `<p>Die Verbindungen nach Eltersdorf und ins Gewerbegebiet stehen im Radzielnetz 2024 als Radvorrangroute, die nach Großgründlach als Nebenroute. In Reutles sind P+R und ein Fahrradparkhaus geplant, an den Tennenloher Haltestellen Abstellanlagen für Räder. All das halten wir für richtig.</p>
<p>Umgesetzt wird es aber nur, „wenn es der städtische Haushalt zulässt“. Wie es um diesen Haushalt steht, ist bekannt. In der Ortsbeiratssitzung am 23. Oktober wurde aus dem Stadtrat darauf hingewiesen, dass selbst der Abruf der Förderung für die Radschnellverbindung von der Haushaltslage abhängt, und die sei „momentan sehr angespannt“. In derselben Sitzung ging es um den Sparvorschlag, die Ortsbeiräte abzuschaffen. Wir rechnen deshalb damit, dass die Alltagswege um Tennenlohe noch lange auf sich warten lassen.</p>
<p>Die Radschnellverbindung dagegen bindet Geld auf Jahrzehnte. Die Nutzen-Kosten-Analyse setzte 2021 für den ganzen Korridor rund 29 Mio. € an, davon 2,5 Mio. € für alle Bauwerke zusammen. Inzwischen schätzt die Vorplanung allein die Querung der Südkreuzung auf 16,6 bis 19,7 Mio. € netto. Ob und mit welcher Quote der Bau nach 2030 gefördert wird, ist offen (Türchen 16). Wird gebaut, kommt in jedem Fall der Unterhalt dazu, denn der Bund fördert nur Planung und Bau. Beleuchtung, Winterdienst und Instandhaltung zahlen die Städte selbst, dauerhaft, und das ist sogar Bedingung der Förderung. Die Nutzen-Kosten-Analyse rechnet dafür mit 2,5 % der Baukosten im Jahr, für den Korridor rund 618.000 €. Über 25 Jahre sind das rund 15,5 Mio. €.</p>
<p>Jeder Euro, der dort gebunden ist, fehlt für die Wege, bei denen wir uns einig sind. Deshalb bleibt unsere Bitte an die Stadt: zuerst die Alltagswege. Sie helfen Schülern, Pendlern und Beschäftigten sofort, kosten einen Bruchteil und bringen keinen Konflikt in den Ortskern. Eine Radschnellverbindung durch den Ortskern, bei der Förderung, Standard und Nachfrage offen sind, darf ihnen nicht das Geld nehmen. Wir danken der Mobilitätsplanung für die ausführliche Stellungnahme und bleiben im Gespräch.</p>
<p><strong>Alle Türchen im Überblick:</strong></p>`,
      belege: [
        'Stellungnahme der Stadt, Nr. 30 und Nr. 34',
        'Radzielnetz der Stadt Erlangen (Beschlussvorlage 613/305/2024)',
        'Niederschrift der Sitzung des Ortsbeirats Tennenlohe vom 23.10.2026, S. 4 (TOP 3 und TOP 4)',
        'Nutzen-Kosten-Analyse (30.04.2021), S. 12 (Betrieb und Unterhalt: 2,5 % der Baukosten, 618.000 € pro Jahr; Nutzungsdauer Fahrweg 25 Jahre) und S. 14–15 (Investitionskosten 29,2 Mio. €)',
        'Vorplanung, S. 95 (Querung Südkreuzung)',
        'Verwaltungsvereinbarung Radschnellwege, Art. 3 Abs. 2 und Abs. 3 g',
        'Eigene Rechnung: 25 × 618.000 € ohne Preissteigerung'
      ]
    }
  ]
};
