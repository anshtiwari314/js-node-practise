const fs = require('fs');

fs.readFile('tet2.js','utf-8',(err,result)=>{
    
    if(err){
        console.log(err);
        return;
    }

    setTimeout(()=>console.log("set timeout"),0)
    setImmediate(()=>console.log("set immediate"))
    console.log(result);
})