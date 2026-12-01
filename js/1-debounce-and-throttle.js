function debounce(fn,delay){
    let timer;
    return (...args)=>{
        clearTimeout(timer);
        timer=setTimeout(()=>fn(...args),delay)
    }
}

logSearch = debounce((q)=> console.log('debounced',q),500)
logSearch('h')
logSearch('he')
logSearch('hell')
logSearch('hello')

function throttle(fn,threshold){
    let lastRun = 0
    return (...args)=>{
        let now = Date.now();
        if(now - lastRun >= threshold){
            lastRun = now;
            fn(...args);
        } 
    }
}

const thorttleSearch = throttle((q)=>console.log('throttle execution',q),100)
thorttleSearch('h')
thorttleSearch('he')
thorttleSearch('hel')

setTimeout(()=>thorttleSearch('helllo'),200)

//throttle 
// u can only call the same function only after certain time 

//debounce resets time every call 