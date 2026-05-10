function demarrerTimer() {

  etat.tempsRestant = DUREE_TOUR;

  document.getElementById('timer-j' + etat.joueurActif).textContent = etat.tempsRestant;//afficher 30 dans le panneau du joueur actif immediatement avant que le timer demarre

  etat.timerInterval = setInterval(function() {

    etat.tempsRestant--;

    document.getElementById('timer-j' + etat.joueurActif).textContent = etat.tempsRestant;

    if (etat.tempsRestant <= 0) {
      ajouterJournal('⏱ Joueur ' + etat.joueurActif + ' a dépassé le temps !');
      clearInterval(etat.timerInterval);
      if (etat.phase === 'mouvement') {
        passerAuJoueurSuivantMouvement();
      }
    }

  }, 1000);

}

function reinitialiserTimer() {
  clearInterval(etat.timerInterval);
  demarrerTimer();
}