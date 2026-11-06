const util = require('util')
const fs = require('fs')

// Convert fs.readFile (callback-based) into a promise-based function
const readFilePromise = util.promisify(fs.readFile)

async function getFile(){
    try{
       const data = await readFilePromise('./node/1-child-process.js','utf-8')
       console.log(data)
    }catch(err){
        console.log(err)
    }
}

getFile()

const complexObject = {
    user: {
      profile: {
        name: 'Alice',
        settings: {
          theme: 'dark',
          notifications: { email: true, sms: false }
        }
      }
    }
  };
  
  // Inspect down to 5 layers deep and add terminal colors
  console.log(util.inspect(complexObject, { depth: 5, colors: true }));
  //console.log(complexObject)

//typeof operator is often unreliable (e.g., typeof [] and typeof null both return 'object'), 
// util.types provides precise, built-in methods to verify exact data types.
  util.types.isDate(new Date());     // true
  util.types.isRegExp(/abc/);       // true
  util.types.isPromise(Promise.resolve()); // true
  util.types.isMap(new Map());       // true


//Depracating warning


const oldFunction = util.deprecate(() => {
  console.log('Doing things the old way...');
}, 'oldFunction() is deprecated. Use modernFunction() instead.');

oldFunction();

//c type formatting 
const message = util.format('User %s logged in from IP %s %d times.', 'Admin', '192.168.1.1', 5);
console.log(message); 