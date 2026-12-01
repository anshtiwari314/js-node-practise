const util = require("util")

const original = {a:1,nested: {b:2}}

// arrays 
// const newArr1 = [...original.nested]
// const newArr2 = Array.from([1,2,3])


const duplicate = {...original} 
duplicate.nested.b =5
duplicate.a = 4
console.log("duplicate: ",util.inspect( duplicate,{depth:2,colors:true}))
console.log("original: ",util.inspect( original,{depth:2,colors:true}))

//shallow copy only afects top level but nested level will remain same refernce of old object

//deep copy 
const deep = JSON.parse(JSON.stringify(original))
