//A Generator is a special type of function in JavaScript that can pause its 
// execution mid-way, exit, and later resume exactly where it left off.

// 1. Define the generator function
function* countToThree() {
    console.log("Starting...");
    yield 1; // Pauses here and outputs 1
    
    console.log("Resuming...");
    yield 2; // Pauses here and outputs 2
    
    yield 3; // Pauses here and outputs 3
    return "Finished!";
  }
  
  // 2. Calling the function returns a "Generator Object" (it does NOT run yet)
  const counter = countToThree(); 
  console.log(counter.next()); // Output: Starting... { value: 1, done: false }
  console.log(counter.next()); // Output: Resuming... { value: 2, done: false }
  console.log(counter.next()); // Output: { value: 3, done: false }
  console.log(counter.next()); // Output: { value: "Finished!", done: true }  

//*********
  function* infiniteIdGenerator() {
    let id = 1;
    while (true) {
      yield id++;
    }
  }