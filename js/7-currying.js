// it transforms a function of multiple arguments into a 
// chain of functions , each taking one argument

function add(a,b,c,){
    return a+b+c 
}

function curriedAdd(a){
    return (b)=> (c)=> a+b+c 
}

curriedAdd(1)(2)(3); 

//examples 




