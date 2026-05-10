let etat = {
  joueurActif:      1,//joueur 1 commence toujours 
  phase:            'placement',
  caseSelectionnee: null,
  scores:           { 1: 0, 2: 0 },
  unitesAPoser:     { 1: ['T','S','S','C','S'], 2: ['T','S','S','C','S'] },
  timerInterval:    null,
  tempsRestant:     30
};


function initialiserGrille() {

  etat.grille = [];

  for (let ligne = 0; ligne < NB_LIGNES; ligne++) {

    etat.grille[ligne] = [];//pour chaque ligne creer un tableau vide :tableau de tableaux

    for (let col = 0; col < NB_COLONNES; col++) {

      etat.grille[ligne][col] = {
        joueur: 0,
        unite:  null,//par defaut : pas d'unite sur cette case
        type:   'neutre'// type de base 
      };

    }
  }

  for (let i = 0; i < CASES_SPECIALES.bonus.length; i++) {
    let l = CASES_SPECIALES.bonus[i][0];
    let c = CASES_SPECIALES.bonus[i][1];
    etat.grille[l][c].type = 'bonus';
  }

  for (let j = 0; j < CASES_SPECIALES.piege.length; j++) {
    let l = CASES_SPECIALES.piege[j][0];
    let c = CASES_SPECIALES.piege[j][1];
    etat.grille[l][c].type = 'piege';
  }

}

function demarrerJeu() {

  initialiserGrille();// creer tableau 8*8 en memoire

  creerGrille();// dessine les 64 cases dans le HTML 

  afficherTour(1, 'Placement des unités');

  afficherMessage('Joueur 1 : placez votre unité dans la zone bleue');

  ajouterJournal('La partie commence !');

  demarrerTimer();

}


function cliquerCase(ligne, col) {

  if (etat.phase === 'fini') {
    return;//arreter tout et sortir de la fonction immediatemment
  }

  if (etat.phase === 'placement') {
    placerUnite(ligne, col);
    return;
  }

  if (etat.phase === 'mouvement') {

    let caseCliquee = etat.grille[ligne][col];//recuperer les donnees de la case clique en memoire

    if (caseCliquee.joueur === etat.joueurActif) {
      selectionnerUnite(ligne, col);
      return;
    }

    if (etat.caseSelectionnee !== null) {
      let uneCase = getCase(ligne, col);
      if (uneCase.classList.contains('possible')) {
        deplacerUnite(ligne, col);
        return;
      }
    }

    etat.caseSelectionnee = null;
    montrerCasesPossibles([]);
  }

}  



document.addEventListener('DOMContentLoaded', function() {
  demarrerJeu();
});