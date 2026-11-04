// this modules let's us start another program 
// or help us executing the cmd

const {exec} = require('child_process');
const {spawn} = require('child_process')


// exec('ls -la',(err,stdout,stderr)=>{
//     if(err) return console.error(err);
//     console.log(stdout);
// })

console.log(__dirname)
const child = spawn('node',[`${__dirname}/../js/6-destructuring.js`]);

child.stdout.on('data',(data)=>console.log('output is ',data.toString()))
child.stderr.on('data',(data)=>console.log('error ',data.toString()))
child.on('close',(code)=>console.log('exit',code))


console.log(process.env.NODE_ENV)
console.log(process.env.local_var)