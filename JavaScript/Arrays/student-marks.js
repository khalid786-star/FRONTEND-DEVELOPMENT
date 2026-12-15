// Simple diploma-level array iteration and summary calculations.
const marks = [78, 84, 65, 92, 71];

function calculateAverage(scores) {
  let total = 0;
  for (let i = 0; i < scores.length; i++) {
    total += scores[i];
  }
  return scores.length > 0 ? total / scores.length : 0;
}

console.log("Marks:", marks);
console.log("Average:", calculateAverage(marks));
console.log("Highest:", Math.max(...marks));
