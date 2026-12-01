
for (var i = 0; i < 3; i++) {
    setTimeout(() => console.log(i), 0);
  }
  //******************** */

  for (let i = 0; i < 3; i++) {
    setTimeout(() => console.log(i), 0);
  }

  
//************** */  
  for (let i = 0; i < 2; i++) {
    setTimeout(() => console.log('Timeout:', i), 0);
    Promise.resolve().then(() => console.log('Promise:', i));
  }
  console.log('Sync done');
  
  //***************** */
  async function run() {
    for (let i = 0; i < 2; i++) {
      console.log('Before await:', i);
      await Promise.resolve();
      console.log('After await:', i);
    }
  }
  
  run();
  console.log('Outside loop');
  
  
  //******************
  for (var i = 0; i < 2; i++) {
    ((j) => {
      setTimeout(() => {
        console.log('T:', i, j);
        Promise.resolve().then(() => console.log('P:', i, j));
      }, 0);
    })(i);
  }
  
  //************************** */

  const arr =[1,2];

arr.forEach(async (num) => {
  await Promise.resolve();
  console.log('forEach:', num);
});

console.log('Done');

/************** */

for (var i = 0; i < 3; i++) {
    setTimeout((val) => {
      console.log(i, val);
    }, 0, i);
  }
  
//**************** */

for (let i = 0; i < 2; i++) {
    Promise.resolve().then(() => {
      console.log('Micro:', i);
      setTimeout(() => console.log('Macro from Micro:', i), 0);
    });
    setTimeout(() => console.log('Direct Macro:', i), 0);
  }
  

//******************* */
for (let i = 0; i < 3; i++) {
    setTimeout(() => console.log(i), 0);
    i++;
  }
  
//***************** */

async function test() {
    for (let i = 0; i < 2; i++) {
      await i;
      console.log('Inside:', i);
    }
  }
  
  test();
  Promise.resolve().then(() => console.log('External Promise'));
  console.log('Sync');
  