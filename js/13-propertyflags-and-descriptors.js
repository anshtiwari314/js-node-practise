//Every standard object property has these three flags set to true by default:
// writable , enumerable , configurable 

const user = { name: "Alex" };

// Fetch the descriptor
const descriptor = Object.getOwnPropertyDescriptor(user, "name");

console.log(descriptor);
/* Output:
{
  value: "Alex",
  writable: true,
  enumerable: true,
  configurable: true
}
*/


//***********

const car = {};

Object.defineProperty(car, "make", {
  value: "Toyota",
  writable: false,     // Cannot change the value
  enumerable: true,
  configurable: true
});

car.make = "Tesla"; // Fails silently (or throws an error in strict mode)
console.log(car.make); // Output: Toyota


//************ */

const employee = { name: "Sarah", role: "Developer" };

Object.defineProperty(employee, "salary", {
  value: 90000,
  enumerable: false // Hidden from iterations!
});

// Loop through keys
console.log(Object.keys(employee)); // Output: ["name", "role"] (salary is missing!)
console.log(employee.salary)

//*********

const system = {};

Object.defineProperty(system, "coreId", {
  value: 999,
  configurable: false // Cannot be deleted or changed
});

delete system.coreId; // Fails silently
console.log(system.coreId); // Output: 999