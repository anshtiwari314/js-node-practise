//A polyfill is a piece of code (usually JavaScript on the web) used to provide 
// modern functionality to older web browsers that do not natively support it


Array.prototype.myMap = function (cb){
    
    let arr = []
    for(let i=0;i<this.length;i++){
        let value = cb(this[i],i)
        arr.push(value)
    }
    return arr
}


let arr2= [1,2,3,4,5].myMap((e,idx)=>{
    console.log(e)
    return e*2
})
console.log(arr2)


