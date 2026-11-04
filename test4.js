let arr = [1,2,3,4,5];
[a,b,...rst] = arr; 
console.log(a,b,...rst)

let ob = {a:'1',b:'2',c:'3'};
let {a:m,b:n,...rest} = ob
console.log(m,n)