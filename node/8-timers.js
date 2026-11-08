const { setTimeout:setTimeout2} = require('node:timers/promises');
const {setTimeout} = require("node:timers")
//The primary difference between node:timers and node:timers/promises is how they handle control flow. 
//node:timers relies on callbacks (traditional JavaScript execution), 
//while node:timers/promises uses Promises, allowing you to use native async/await syntax.

async function run(){
    console.log('start 1')
    setTimeout(()=>{console.log('run executed')},2000)
    console.log("end 1")
}
async function run2(){
    console.log('start 2')
    await setTimeout2(2000)
    console.log("end 2")
}

run()
run2()