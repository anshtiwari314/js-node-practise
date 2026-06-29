function addtwo(a){
    return (b)=>a+b
}

function addThree(c){
    return (b)=>addtwo(b)+c
}

addThree(1)(2)(3)