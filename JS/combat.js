function selectionnerUnite(ligne, col) {

  etat.caseSelectionnee = { ligne: ligne, col: col };

  let uneCase = getCase(ligne, col);//recupere div HTML
  let toutesLesCases = document.querySelectorAll('.case.selectee');//trouver toutes les cases avec contour blanc(on les enleve d'abord)
  for (let i = 0; i < toutesLesCases.length; i++) {
    toutesLesCases[i].classList.remove('selectee');
  }
  uneCase.classList.add('selectee');//ajouter contour blanc uniquement sur la case qu'on vient de cliquer 

  let casesPossibles = calculerDeplacements(ligne, col);
  montrerCasesPossibles(casesPossibles);

  let type = etat.grille[ligne][col].unite;
  afficherMessage('Unité ' + UNITES[type].nom + ' sélectionnée — cliquez sur une case jaune');

}


function calculerDeplacements(ligne, col) {

  let type       = etat.grille[ligne][col].unite;
  let maxDeplac  = UNITES[type].deplacement;
  let joueur     = etat.grille[ligne][col].joueur;
  let possibles  = [];

  let directions = [
    [-1,  0],
    [ 1,  0],
    [ 0, -1],
    [ 0,  1]
  ];

  for (let d = 0; d < directions.length; d++) {

    for (let pas = 1; pas <= maxDeplac; pas++) {

      let nouvLigne = ligne + directions[d][0] * pas;
      let nouvCol   = col   + directions[d][1] * pas;

      if (nouvLigne < 0 || nouvLigne >= NB_LIGNES) break;
      if (nouvCol   < 0 || nouvCol   >= NB_COLONNES) break;

      let caseArrivee = etat.grille[nouvLigne][nouvCol];

      if (caseArrivee.joueur === joueur) break;//case ami

      possibles.push({ ligne: nouvLigne, col: nouvCol });

      if (caseArrivee.joueur !== 0) break;//une case ennemie

    }
  }

  return possibles;
}


function deplacerUnite(ligne, col) {

  let ancLigne    = etat.caseSelectionnee.ligne;
  let ancCol      = etat.caseSelectionnee.col;
  let joueur      = etat.joueurActif;
  let type        = etat.grille[ancLigne][ancCol].unite;
  let caseArrivee = etat.grille[ligne][col];

  if (caseArrivee.joueur !== 0 && caseArrivee.joueur !== joueur) {
    let gagne = resoudreCombat(ancLigne, ancCol, ligne, col);
    if (!gagne) {
      afficherMessage('Joueur ' + joueur + ' perd le combat !');
      etat.caseSelectionnee = null;
      montrerCasesPossibles([]);
      passerAuJoueurSuivantMouvement();
      return;
    }
  }

  etat.grille[ancLigne][ancCol].unite = null;
  let ancienneCaseEl = getCase(ancLigne, ancCol);
  ancienneCaseEl.textContent = '';
  ancienneCaseEl.classList.remove('j1', 'j2', 'bonus', 'piege');
  ancienneCaseEl.classList.add(joueur === 1 ? 'j1' : 'j2');

  if (caseArrivee.joueur !== 0) {
    etat.scores[caseArrivee.joueur]--;
  }

  etat.grille[ligne][col].joueur = joueur;
  etat.grille[ligne][col].unite  = type;
  etat.scores[joueur]++;

  afficherUnite(ligne, col, joueur, type);

  ajouterJournal('J' + joueur + ' ' + type + ' : ' + LETTRES_LIGNES[ancLigne] + (ancCol+1) + '→' + LETTRES_LIGNES[ligne] + (col+1), joueur);

  etat.caseSelectionnee = null;
  montrerCasesPossibles([]);

  if (verifierVictoire()) return;

  passerAuJoueurSuivantMouvement();

}
function resoudreCombat(attLigne, attCol, defLigne, defCol) {

  let uniteAtt  = etat.grille[attLigne][attCol].unite;
  let uniteDef  = etat.grille[defLigne][defCol].unite;
  let joueurDef = etat.grille[defLigne][defCol].joueur;

  let deAtt = Math.ceil(Math.random() * 6);
  let deDef = Math.ceil(Math.random() * 6);

  let scoreAtt = deAtt + UNITES[uniteAtt].force;
  let scoreDef = deDef + UNITES[uniteDef].force;

  ajouterJournal('⚔️ ' + deAtt + '+' + UNITES[uniteAtt].force + '=' + scoreAtt + ' vs ' + deDef + '+' + UNITES[uniteDef].force + '=' + scoreDef);

  if (scoreAtt > scoreDef) {
    etat.grille[defLigne][defCol].unite = null;
    colorierCase(getCase(defLigne, defCol), defLigne, defCol);
    ajouterJournal('✅ Joueur ' + etat.joueurActif + ' gagne !', etat.joueurActif);
    return true;
  } else {
    ajouterJournal('❌ Joueur ' + joueurDef + ' résiste !', joueurDef);
    return false;
  }

}


function passerAuJoueurSuivantMouvement() {

  if (etat.joueurActif === 1) {
    etat.joueurActif = 2;
  } else {
    etat.joueurActif = 1;
  }  // etat.joueurActif = etat.joueurActif === 1 ? 2 : 1;

  afficherTour(etat.joueurActif, 'Déplacez une unité');
  afficherMessage('Joueur ' + etat.joueurActif + ' : cliquez sur une de vos unités');
  ajouterJournal('--- Tour Joueur ' + etat.joueurActif + ' ---');
  reinitialiserTimer();

}

function verifierVictoire() {

  if (etat.scores[1] >= CASES_POUR_GAGNER) {
    terminerJeu(1);
    return true;
  }

  if (etat.scores[2] >= CASES_POUR_GAGNER) {
    terminerJeu(2);
    return true;
  }

  let unitesJ1 = 0;
  let unitesJ2 = 0;

  for (let ligne = 0; ligne < NB_LIGNES; ligne++) {
    for (let col = 0; col < NB_COLONNES; col++) {
      if (etat.grille[ligne][col].joueur === 1 && etat.grille[ligne][col].unite !== null) {
        unitesJ1++;
      }
      if (etat.grille[ligne][col].joueur === 2 && etat.grille[ligne][col].unite !== null) {
        unitesJ2++;
      }
    }
  }

  if (unitesJ1 === 0) {
    terminerJeu(2);
    return true;
  }

  if (unitesJ2 === 0) {
    terminerJeu(1);
    return true;
  }

  return false;

}

function terminerJeu(joueur) {
  etat.phase = 'fini';
  clearInterval(etat.timerInterval);
  afficherMessage('🏆 Joueur ' + joueur + ' a gagné avec ' + etat.scores[joueur] + ' cases !');
  ajouterJournal('🏆 VICTOIRE Joueur ' + joueur + ' !', joueur);
  afficherTour(joueur, 'Partie terminée !');
}


