const user = {
    firstName: "Jane",
    lastName: "Doe",
  
    // 1. The Getter (Read access)
    get fullName() {
      return `${this.firstName} ${this.lastName}`;
    },
  
    // 2. The Setter (Write access)
    set fullName(value) {
      const parts = value.split(" ");
      this.firstName = parts[0];
      this.lastName = parts[1];
    }
  };

  
  // Reading triggers the GETTER function implicitly
console.log(user.fullName); // Output: Jane Doe

// Writing triggers the SETTER function implicitly
user.fullName = "John Smith"; 

console.log(user.firstName); // Output: John
console.log(user.lastName);  // Output: Smith