function creerGrille() {

  let divGrille  = document.getElementById('grille');
  let divLettres = document.getElementById('lettres-lignes');

  divGrille.innerHTML  = '';
  divLettres.innerHTML = '';

  for (let ligne = 0; ligne < NB_LIGNES; ligne++) {

    let span = document.createElement('span');//creer une span
    span.textContent = LETTRES_LIGNES[ligne];
    divLettres.appendChild(span);//ajoute span dans div

    for (let col = 0; col < NB_COLONNES; col++) {

      let uneCase = document.createElement('div');
      uneCase.className = 'case';
      uneCase.setAttribute('data-ligne', ligne);
      uneCase.setAttribute('data-col', col);

      colorierCase(uneCase, ligne, col);

      uneCase.addEventListener('click', function() {
        let l = parseInt(this.getAttribute('data-ligne'));
        let c = parseInt(this.getAttribute('data-col'));
        cliquerCase(l, c);
      });

      divGrille.appendChild(uneCase);
    }
  }
}

function colorierCase(uneCase, ligne, col) {

  uneCase.classList.remove('j1', 'j2', 'bonus', 'piege');
  uneCase.textContent = '';

  if (ZONE_DEPART[1].indexOf(ligne) !== -1) {
    uneCase.classList.add('j1');
  }
  else if (ZONE_DEPART[2].indexOf(ligne) !== -1) {
    uneCase.classList.add('j2');
  }
  else {
    for (let i = 0; i < CASES_SPECIALES.bonus.length; i++) {
      if (CASES_SPECIALES.bonus[i][0] === ligne && CASES_SPECIALES.bonus[i][1] === col) {
        uneCase.classList.add('bonus');
        uneCase.textContent = '⭐';
      }
    }
    for (let j = 0; j < CASES_SPECIALES.piege.length; j++) {
      if (CASES_SPECIALES.piege[j][0] === ligne && CASES_SPECIALES.piege[j][1] === col) {
        uneCase.classList.add('piege');
        uneCase.textContent = '💀';
      }
    }
  }
}

function getCase(ligne, col) {
  return document.querySelector('[data-ligne="' + ligne + '"][data-col="' + col + '"]');//retourner la case trouvee
}


function afficherUnite(ligne, col, joueur, type) {
  let uneCase = getCase(ligne, col);
  uneCase.textContent = UNITES[type].emoji;
  uneCase.classList.remove('j1', 'j2');
  uneCase.classList.add(joueur === 1 ? 'j1' : 'j2'); //si joueur=1 bleu sinon rouge 
}

function montrerCasesPossibles(listeCases) {

  let toutesLesCases = document.querySelectorAll('.case.possible');
  for (let i = 0; i < toutesLesCases.length; i++) {
    toutesLesCases[i].classList.remove('possible');
  }

  for (let j = 0; j < listeCases.length; j++) {
    let uneCase = getCase(listeCases[j].ligne, listeCases[j].col);// listeCases tableau envoye par game.js
    if (uneCase) uneCase.classList.add('possible');
  }
}

function afficherMessage(texte) {
  document.getElementById('message-etat').textContent = texte;//exemple: Joueur1 :placez votre unite
}

function ajouterJournal(texte, joueur) {
  let journal = document.getElementById('journal');
  let nouvelleLigne = document.createElement('div');// creer une nouvelle ligne vide
  nouvelleLigne.className = 'action-log';// la donne une classe css
  if (joueur === 1) nouvelleLigne.classList.add('j1');
  if (joueur === 2) nouvelleLigne.classList.add('j2');
  nouvelleLigne.textContent = texte;
  journal.insertBefore(nouvelleLigne, journal.firstChild);// ajoute la avant le 1er element existant : le plus recent est toujours en haut
}


function afficherTour(joueur, phase) {
  document.getElementById('tour-actuel').textContent = 'Joueur ' + joueur;
  document.getElementById('phase-actuelle').textContent = phase;
  document.getElementById('score-j1').textContent = etat.scores[1];
  document.getElementById('score-j2').textContent = etat.scores[2];
  document.getElementById('info-j1').classList.remove('actif');
  document.getElementById('info-j2').classList.remove('actif');
  document.getElementById('info-j' + joueur).classList.add('actif');
}
