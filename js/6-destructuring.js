let arr = [1,2,3,4,5];
[a,b,...rst] = arr 
console.log(a ,b)
console.log(rst)

// object destructuring
let ob = {a:1,b:2,c:3,d:'4',e:5}
let {a:m,b:n,...rest} = ob  
console.log(m,n,rest)