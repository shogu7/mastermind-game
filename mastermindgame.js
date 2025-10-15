// Rule : Adaptation au contexte :

// Ici, le joueur A sera représenté par l’ordinateur.

// Vous, ou l’un de vos collègues, prend le rôle du joueur B.

// Pour des questions de contraintes techniques, les couleurs bleu, rouge, jaune, vert seront respectivement remplacées par les valeurs numériques 1,2,3,4.

// L’ordinateur propose une série aléatoire de 4 valeurs comprises entre 1 et 4.

// La réponse de l’ordinateur est constituée de 2 messages  à destination du joueur B :

// x pions bien placés,

// y pions de la bonne couleur mais mal placés.

//  Ou :

// Manche perdue si nombre d'essais maximum atteint.

// Manche gagnée si 4 pions découverts en bonne place.

// Dans tous les cas, affichage du nombre de points acquis au cours de la manche.
import genererSolution from './genererSolution.js';
import promptSync from 'prompt-sync';
const prompt = promptSync({sigint: true});

function mastermindgame() {
    
let essais = 0;
const maxEssais = 10;
let points = 0; // per round win 25 points

let solution = genererSolution();
console.log('Solution is:', solution);

while (essais < maxEssais) { // limit set to maxEssais variable
    let proposition = [];
    console.log(`You have ${maxEssais - essais} attempts left.`);
    proposition = prompt('Enter your proposition (4 numbers between 1 and 4, separated by spaces):');
    proposition = proposition.split(' ').map(Number);
    if (proposition.length !== 4 || proposition.some(num => num < 1 || num > 4)) {
        console.log('Invalid input. Please enter exactly 4 numbers between 1 and 4.');
        continue;
    }

    essais++; // increment attempts

    let wellPlaced = 0;
    let wellColor = 0;
    
    // create copies of the soluce and proposition arrays
    let solutionCopy = [...solution];
    let propositionCopy = [...proposition];

    if (proposition.toString() === solution.toString()) {
        points += 25; // bonus for winning the round
        break;
    }

    for (let i = 0; i < 4; i++) { // verify for each number if well placed
        if (propositionCopy[i] === solutionCopy[i]) {
            wellPlaced++;
            solutionCopy[i] = propositionCopy[i] = null;
        }

    }

    for (let i = 0; i < 4; i++) { // verify how much the array contains the right numbers
        if (propositionCopy.includes(solutionCopy[i]) && solutionCopy[i] !== null  ) {
            wellColor++;
            let index = propositionCopy.indexOf(solutionCopy[i]);
            propositionCopy[index] = null; // avoid double counting
            solutionCopy[i] = null; // avoid double counting            
        }
    }

    console.log(`Attempt ${essais}: ${wellPlaced} well placed, ${wellColor} well color.`);

    let pointsThisRound = wellPlaced * 2 + wellColor; // calculate points for this round
    points += pointsThisRound; // add to total points
    console.log(`You earned ${pointsThisRound} points this round. Total points: ${points}`);

    }

    if (points < 25) { // less than 25 points lost {
        console.log(`You lost the game. Try again! The solution was: ${solution}. Your total points: ${points} . End of the game.`);   
    } 

    else {
        console.log(`Congratulations! You've guessed the solution ${solution} in ${essais} attempts.`);  
    }   
}

mastermindgame();
