const user = { name: 'Alice' };

function greet(greeting, punctuation) {
  console.log(`${greeting}, my name is ${this.name}${punctuation}`);
}

// Executes immediately
greet.call(user, 'Hello', '!');



const args = ['Hey', '...'];
// Executes immediately, unpacks the array automatically
greet.apply(user, args);

// ************

const user2 = {
    name: 'Charlie',
    sayHi() {
      console.log(`Hi, I am ${this.name}`);
    }
  };
  
  
  // Problem: Loss of context in a callback
  setTimeout(user2.sayHi, 1000); // Output: Hi, I am undefined (or window.name)
  
  // Solution: Bind the context permanently
  const boundSayHi = user2.sayHi.bind(user);
  setTimeout(boundSayHi, 1000); 