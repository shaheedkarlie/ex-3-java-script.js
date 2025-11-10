//  TODO: Create a global variable called globalCount
let globalCount = 0;

//TODO: Create a function that demonstrates local scope
function localScopeDemo() {
  let localCount = 10; // local variable (only accessible inside this function)
  console.log("Inside localScopeDemo:");
  console.log("localCount =", localCount);
  console.log("globalCount =", globalCount);
}

//TODO: Create a function that tries to modify both variables
function modifyCounts() {
  // Modify the global variable
  globalCount += 5;

  // Attempt to modify a local variable (won’t work unless it’s defined here)
  try {
    localCount += 5; // localCount is not defined in this scope
  } catch (error) {
    console.log("Error modifying localCount:", error.message);
  }

  console.log("After modification attempt:");
  console.log("globalCount =", globalCount);
}

//TODO: Create a Student constructor function
function Student(name, age, grade) {
  this.name }
