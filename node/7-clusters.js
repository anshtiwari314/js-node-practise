const cluster = require('cluster')
const os = require('os')
const http = require('http')

let cpus= os.cpus().length

if(cluster.isPrimary){
    console.log(`main cluster id is ${process.pid}`)
    for(let i=0;i<cpus;i++){
        cluster.fork()
    }

    cluster.on('exit',(worker,code,signal)=>{
        console.log(`Worker ${worker.process.pid} died. Code: ${code}, Signal: ${signal}`);
        cluster.fork()
        console.log('spawning a new worker')
        
    })

}else{
    console.log(`worker is live with ${process.pid}`)

    function cb(req,res){
        if(req.url==='/' & req.method==='GET')
            //res.writeHead(200,{"Content-Type":"application/json"})
            res.json("hello world")
    }
    
    let server = http.createServer(cb)
    server.listen(3000)
}