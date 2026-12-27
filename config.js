/* Instellingen voor deze klant-app.
   Zelfde code voor elke klant; enkel dit bestand, manifest.webmanifest en de map icons verschillen.
   LET OP: "opslag" nooit wijzigen na ingebruikname, anders start de app leeg. */
self.APP = {
  naam: 'Tijdregistratie Rooftech',    // in de app en in back-ups
  kort: 'Rooftech',                    // in de titelbalk van de browser
  slug: 'rooftech',                    // begin van bestandsnamen (back-up, export)
  opslag: 'tijdregistratie.rooftech',  // naam van de opslag op het toestel (NIET wijzigen)
  cache: 'rooftech-v',                 // naam van de offline-cache
  accent2: '#ecebe4',                  // lichte achtergrondkleur (olijf, huisstijl Rooftech)
  functies: { materialen: true },      // extra functies die enkel bij deze klant aan staan
  // Artikellijst voor Materialen (uit de bestelbon van Rooftech); eenheid en prijs vult de klant zelf aan in ⚙
  artikels: ['Isolatie', 'Isolatieschuim', 'Vernis', 'V3', 'Onderlaag', 'Toplaag', 'Gas', 'Hoeklat', 'Tapper', 'Afvoerbuis',
    'Dakrand', 'Dakrandhoeken', 'Dakrandbevestiging', 'Drukrand', 'Solin', 'Resitrix', 'Silicone', 'Dakdoorvoer', 'Daglicht', 'Hout'],
  demoWerk: ['Extra dakdoorvoer plaatsen', 'Herstelling lek na storm', 'Bijkomende dakrand (aluminium)', 'Spoedinterventie lekkage'],
};
