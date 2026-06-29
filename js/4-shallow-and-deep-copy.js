const original = {a:1,nested: {b:2}}

// arrays 
const newArr1 = [...original.nested]
const newArr2 = Array.from([1,2,3])


//deep copy 
const deep = JSON.parse(JSON.stringify(original))
