function makeCounter(){
    let count =0 
    return ()=>{
        return count++
    }
}

let counter = makeCounter()
console.log(counter())
console.log(counter())
console.log(counter())
console.log('\n')

// function remembers internal scope variable even after being executed 
// also use in debounce & throttle 
