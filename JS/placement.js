function placerUnite(ligne, col) {

  let joueur = etat.joueurActif;

  if (ZONE_DEPART[joueur].indexOf(ligne) === -1) {
    afficherMessage('Placez vos unités dans votre zone seulement !');
    return;
  }

  if (etat.grille[ligne][col].unite !== null) {
    afficherMessage('Cette case est déjà occupée !');
    return;
  }

  let type = etat.unitesAPoser[joueur].shift();//shift enleve et retourne le premier elem du tableau

  etat.grille[ligne][col].joueur = joueur;
  etat.grille[ligne][col].unite  = type;

  afficherUnite(ligne, col, joueur, type);//affiche l'emoji

  etat.scores[joueur]++;
  afficherTour(joueur, 'Placement des unités');

  ajouterJournal('J' + joueur + ' place ' + type + ' en ' + LETTRES_LIGNES[ligne] + (col+1), joueur);

  passerAuJoueurSuivantPlacement();

}


function passerAuJoueurSuivantPlacement() {

  let j1Fini = etat.unitesAPoser[1].length === 0;
  let j2Fini = etat.unitesAPoser[2].length === 0;

  if (j1Fini && j2Fini) {
    etat.phase = 'mouvement';
    etat.joueurActif = 1;
    afficherTour(1, 'Déplacez une unité');
    afficherMessage('Joueur 1 : cliquez sur une de vos unités');
    ajouterJournal('--- Phase mouvement commence ---');
    reinitialiserTimer();
    return;
  }

  if (etat.joueurActif === 1) {
    etat.joueurActif = 2;
  } else {
    etat.joueurActif = 1;
  } //etat.joueurActif === 1 ? 2 : 1 

  if (etat.unitesAPoser[etat.joueurActif].length === 0) {
    if (etat.joueurActif === 1) {
      etat.joueurActif = 2;
    } else {
      etat.joueurActif = 1;
    }
  }

  let joueur = etat.joueurActif;
  let restant = etat.unitesAPoser[joueur].length;
  afficherTour(joueur, 'Placement des unités');
  afficherMessage('Joueur ' + joueur + ' : placez une unité (' + restant + ' restante(s))');
  reinitialiserTimer();

}