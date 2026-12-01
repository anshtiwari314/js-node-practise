//You can use a proxy to ensure that an object only receives valid data. 
// If someone tries to pass a string instead of a number, 
// the proxy can block it and throw an error.

const user = { name: "Alex", age: 25 };

const validatedUser = new Proxy(user, {
  set(target, property, value) {
    if (property === "age" && typeof value !== "number") {
      throw new TypeError("Age must be a number!");
    }
    target[property] = value; // Accept the change
    return true;
  }
});

validatedUser.age = 30;      // Works perfectly!
 //validatedUser.age = "thirty"; // ❌ Crashes! Throws 
 

 const wallet = { balance: 100 };

const monitoredWallet = new Proxy(wallet, {
  get(target, property) {
    console.log(`⚠️ Alert: Someone checked the ${property}!`);
    return target[property];
  }
});

console.log(monitoredWallet.balance); 