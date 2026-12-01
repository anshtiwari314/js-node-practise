//In Node.js, __dirname and __filename are built-in module variables that 
// provide absolute directory and file paths for the current JavaScript module.


// 1. common js module variables
console.log("Directory path:", __dirname);
console.log("Full file path:", __filename);

//also module , exports , require


// 2. Built-in Core Global Objects
//Node.js also provides true global variables that are accessible anywhere 
// in your application without importing anything:

//process , global , console
global.appName = "SecureGateway";


console.table([
    { Component: "Node Engine", Value: process.version },
    { Component: "Platform OS", Value: process.platform },
]);