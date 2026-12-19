/** Omschrijving (alt-tekst) per foto uit src/assets/foto/, op één plek zodat dezelfde foto overal dezelfde tekst heeft. */
export const alt: Record<string, string> = {
  '08bbdcab-516e-454e-a35b-29b431bb9fb5.jpg': 'Badkamermeubel op maat met zwarte stalen spiegel',
  '75fe588e-a946-44fd-959c-4a5b1d1639e4.jpg': 'Stalen binnendeuren met glas in een lichte gang',
  '93adb03a-bcd3-4e32-82ad-66636cb1c1b7.jpg': 'Badkamer onder het dak met vrijstaand bad en stalen afwerking',
  'Bergstraat-Brasschaat-Stal-Metaalprojecten-3.jpg': 'Witte dubbele poort aan een oprit in Brasschaat',
  'BoetikBloss-Sint-Job-Staal-Metaalprojecten-2.jpg': 'Zwarte stalen binnendeur met glas in Sint-Job',
  'Den-Dijk-Kalmthout-Stal-Metaalprojecten-1.jpg': 'Zwarte poort en omheining aan een oprit in Kalmthout',
  'Den-Dijk-Kalmthout-Stal-Metaalprojecten-3.jpg': 'Zwarte poort aan een oprit in Kalmthout',
  'Het-Geleeg-Gooreind-Stal-Metaalprojecten.jpg': 'Stalen deur en glaswand onder een trap in Gooreind',
  'IMG_4324.jpg': 'Groot stalen raam in een wit buitengebouw',
  'IMG_5671.jpg': 'Zwarte schuifpoort tussen witte pilaren',
  'IMG_5673.jpg': 'Groene draaipoort aan een oprit',
  'IMG_5679.jpg': 'Geopende groene poort aan een straat',
  'IMG_5683.jpg': 'Zwarte poort tussen twee bakstenen woningen',
  'IMG_5685.jpg': 'Zwarte poort tussen een houten wand en een bakstenen muur',
  'PHOTO-2024-08-02-11-41-59-2.jpg': 'Designtrap met zwevende houten treden',
  'PHOTO-2024-08-02-11-41-59.jpg': 'Zwarte poort met verticale lamellen tussen witte pilaren',
  'PHOTO-2024-08-02-11-42-00-1.jpg': 'Woonkamer met een zwevende designtrap boven de zetel',
  'PHOTO-2024-08-02-11-42-00.jpg': 'Zwevende designtrap in een woonkamer',
  'Stal-Metaalprojecten-02-1.jpg': 'Stalen binnendeur met glas in een woonkamer',
  'Stal-Metaalprojecten-02-2.jpg': 'Zwarte stalen trapleuning',
  'Stal-Metaalprojecten-02-5.jpg': 'Zwarte stalen trapleuning met houten handgreep',
  'Stal-Metaalprojecten-02-8.jpg': 'Stalen trap met leuning naar een terras',
  'Stal-Metaalprojecten-02-9.jpg': 'Balustrades op de balkons van een appartementsgebouw',
  'Stal-Metaalprojecten-Vinkenlaan-Schoten-1.jpg': 'Stalen binnendeur met matglas in Schoten',
  'Stal-Metaalprojecten-Vinkenlaan-Schoten-2.jpg': 'Badkamer met stalen glazen deur in Schoten',
  'Stal-Metaalprojecten-Vinkenlaan-Schoten-4.jpg': 'Stalen binnendeur met matglas tegen een rode muur in Schoten',
  'e31ba512-76ff-47d3-b56c-3393bd85c53d.jpg': 'Gang met stalen glaswanden en deuren',
};

/** Foto-object voor componenten: { name, alt } */
export const f = (name: string) => ({ name, alt: alt[name] ?? '' });

/** Foto-velden voor kaarten: { foto, alt } */
export const fotoVan = (name: string) => ({ foto: name, alt: alt[name] ?? '' });
