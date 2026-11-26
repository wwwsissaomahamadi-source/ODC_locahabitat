import {Logement} from '../models/logement.model';

export const logements: Logement[] = [
  {
    id: 1,
    titre: "villa 3 chambres à Ouaga 2000",
    type: "maison",
    ville: "Ouagadougou",
    quartier: "Ouaga 2000",
    prixMensuel: 250000,
    surface: 180,
    chambres: 3,
    meuble: true,
    disponible: true,

  },
  // + 4 autres logements (voir le guide)
];
