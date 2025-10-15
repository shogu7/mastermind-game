//  function to generate a number between 1 and 4

function genererSolution() { 
    let solution = [];
    for (let i = 0; i < 4; i++) {
        solution.push(Math.floor(Math.random() * 4) + 1); // push to ramdom number in array
    }
    return solution;
}
export default genererSolution;