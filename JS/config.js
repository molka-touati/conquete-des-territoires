const NB_LIGNES = 8;
const NB_COLONNES = 8;
const CASES_POUR_GAGNER = 33;
const NB_UNITES = 5; //chaque joueur a 5 unités
const DUREE_TOUR = 30;

const UNITES = {

  S: { nom: 'Soldat',   force: 2, deplacement: 1, emoji: '🪖' },
  C: { nom: 'Cavalier', force: 1, deplacement: 2, emoji: '🐴' },
  T: { nom: 'Tank',     force: 3, deplacement: 1, emoji: '🛡️' }

};


const ZONE_DEPART = {
  1: [0, 1],//tableau
  2: [6, 7]
};

const CASES_SPECIALES = {
  bonus: [ [2,2], [2,6], [5,1], [5,6] ],
  piege: [ [3,5], [4,2] ]
};//T[i][j]

const LETTRES_LIGNES = ['A','B','C','D','E','F','G','H'];