/*
 * LISTE DES APPLICATIONS DU LANCEUR MDB-LAB_APP — seul fichier à modifier pour ajouter, retirer ou renommer une application.
 *
 *  id          : mot court sans espace ni accent (sert à l’adresse  ...?app=id  et au choix « au démarrage »)
 *  nom         : nom affiché sur la tuile
 *  detail      : une ligne d’explication sous le nom
 *  sigle       : 2 à 4 lettres affichées dans la pastille
 *  url         : adresse /exec du déploiement Apps Script (Déployer > Gérer les déploiements > URL de l’application Web)
 *  cadre       : true  = l’application s’ouvre dans le lanceur (son Code.gs accepte ?cadre=1)
 *  alerte      : true  = le lanceur vérifie chaque minute les fiches en attente (Programme d’essais seulement)
 *
 *  Une application sans adresse (url: '') n’est pas affichée : il suffit de coller son adresse /exec pour la faire apparaître.
 *  Après une modification : enregistrer le fichier sur GitHub, puis fermer et rouvrir le lanceur sur les tablettes.
 */
var MDBLAB_APPLICATIONS = [
  /* ---------- Essais et PV ---------- */
  { id: 'icgtr', nom: 'IC GTR', sigle: 'GTR', cadre: true,
    detail: 'Identification et classification des sols (GTR)',
    url: 'https://script.google.com/macros/s/AKfycbzpRyVNqZig_8sLco5ehxmw-r6ISXKT9nA_1XppN49-62qDQYsAflbC8g821OFARzkrFQ/exec' },
  { id: 'granulats', nom: 'Essais sur granulats', sigle: 'GRA', cadre: true,
    detail: 'Granulats et formulation béton',
    url: 'https://script.google.com/macros/s/AKfycbwr22HfJX7or4v4EHANpYhj4EZuhJwBoMYz4ry18dPIP649dC9D3uwbTr2a5Psxsjefxg/exec' },
  { id: 'meca', nom: 'Essais mécaniques', sigle: 'MÉC', cadre: true,
    detail: 'Sols (oedomètre, cisaillement…) et roches',
    url: 'https://script.google.com/macros/s/AKfycbybx-MFc8Fg6oIXEIGBeBIMU9liWnPtDbEHtDroRgY1pXQ_VGqL-s1laCDm3MWlbys/exec' },
  { id: 'insitu', nom: 'Essais in situ', sigle: 'ISI', cadre: true,
    detail: 'Pénétromètre, cône à sable, densitomètre, coupes de puits',
    url: 'https://script.google.com/macros/s/AKfycbwzZJdBBML2SmzYCWj9A_VEfV4MuTso8RxvK1ICDrwGdOjrUU2Bw_TCTCo4rC9q2Dw9Cg/exec' },
  { id: 'rc', nom: 'Compression, traction et fendage', sigle: 'RC', cadre: true,
    detail: 'Rc et module d’élasticité, traction des sols-ciment, fendage des pavés',
    url: 'https://script.google.com/macros/s/AKfycbz5edKPs4ESwppXoAFTgTatpnb09reZD_mR8R3Q3z9uUQbNIWr1NyKvY01bdBzia0zz/exec' },
  { id: 'beton', nom: 'Registre béton', sigle: 'RCB', cadre: true,
    detail: 'Registre des PV d’écrasement béton',
    url: 'https://script.google.com/macros/s/AKfycbw5q49d-11CyRLHKvhlEqG8Mo_DwZtnx8JhJheYpEUeCPyhWvAUbswuQ92WkD67mI9b/exec' },
  { id: 'neutre', nom: 'PV des essais', sigle: 'PV', cadre: true,
    detail: 'PV à partir des modèles Excel du laboratoire',
    url: 'https://script.google.com/macros/s/AKfycbwdp_5_MI_OSDekD9e0ZKnnxRAlNmQ8fixPNQP4v56Bue7KLj1JGVG27mW1E5_V9n3G5g/exec' },
  /* ---------- Suivi du laboratoire ---------- */
  { id: 'programme', nom: 'Programme d’essais', sigle: 'PE', cadre: true, alerte: true,
    detail: 'Fiches des ingénieurs : essais à programmer',
    url: 'https://script.google.com/macros/s/AKfycbwjxT7pii7oILKb8Knoc4p5f4rRD9zXMuEyEcgmIzJOZqAzhiObg15mziZReAXA4vM/exec' },
  { id: 'reception', nom: 'Réception des échantillons', sigle: 'REC', cadre: true,
    detail: 'Registre de réception des échantillons',
    url: 'https://script.google.com/macros/s/AKfycbzBwjwa4gwd9xpydz9M7Kd1recVk_oG5VsK8av-EBHqq-CC_zX9KBaLYq81kzC01NjNvg/exec' },
  { id: 'suivi', nom: 'Suivi des essais', sigle: 'SE', cadre: true,
    detail: 'Avancement des essais par dossier',
    url: 'https://script.google.com/macros/s/AKfycbx1Tztw3RyzF4TMpBTFx8UEXmbJ_QCHkuJQGA7UGBTCEMiR7wKUvCg9McFPYHf2Yg2t9Q/exec' },
  { id: 'suivibeton', nom: 'Suivi béton', sigle: 'SB', cadre: true,
    detail: 'Suivi des prélèvements et des écrasements',
    url: 'https://script.google.com/macros/s/AKfycbx4GFc0blPl2sg8rEwTpMmSKCvCp6Y_iAZxDPMqUyfe7IIaGR-7n6TwnAmEYYEMwYjYiA/exec' },
  /* ---------- Gestion du laboratoire ---------- */
  { id: 'facturation', nom: 'Affaires et facturation', sigle: 'FAC', cadre: true,
    detail: 'Suivi des affaires et de la facturation',
    url: 'https://script.google.com/macros/s/AKfycby8gKmMa2c7ps6b-UE_Wt9b-VOdCc745Ho7IyGDLFyN-_Q2BAVUEuFpOJAKZEan4ICj/exec' },
  { id: 'materiel', nom: 'Gestion du matériel', sigle: 'MAT', cadre: true,
    detail: 'Sorties et retours du matériel',
    url: 'https://script.google.com/macros/s/AKfycbwbPD2tIiaQlUpF9MEPH-0CHGWVGgSs90Bp3e4QArLYqpruckOf5IT9DqUbfjHnhZIg/exec' },
  { id: 'metrologie', nom: 'Métrologie', sigle: 'MET', cadre: true,
    detail: 'Étalonnages et vérifications des équipements',
    url: 'https://script.google.com/macros/s/AKfycbzWSbhGK_CNV3zxlo-YYbf8F0Ltzk18m9ouFKXRxiVXO1y4VjE7LFV2MAyn7rSFoKq5-A/exec' },
  { id: 'todo', nom: 'To-Do list', sigle: 'TD', cadre: true,
    detail: 'Tâches et rappels',
    url: 'https://script.google.com/macros/s/AKfycbxKcmtRWF_6KglwRHn8mwlgTgPeJI-phDuH5zXCndMnGTIXavG7Zcz-ubxpqI4jWF8/exec' }
];
