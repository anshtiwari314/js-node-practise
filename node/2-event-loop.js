// ┌─────────────────────────────────────────────────────────────┐
//   │                        START MODULE                         │
//   └──────────────────────────────┬──────────────────────────────┘
//                                  │
//      ┌───────────────────────────▼───────────────────────────┐
//      │ 1. TIMERS PHASE                                       │
//      │    • setTimeout(() => {}, delay)                      │
//      │    • setInterval(() => {}, interval)                  │
//      └───────────────────────────┬───────────────────────────┘
//                                  │
//         ★ [Checkpoint: nextTick & Promise Microtasks Run]
//                                  │
//      ┌───────────────────────────▼───────────────────────────┐
//      │ 2. PENDING CALLBACKS PHASE                            │
//      │    • TCP errors (e.g., ECONNREFUSED)                  │
//      │    • System stream anomalies or disk write errors      │
//      └───────────────────────────┬───────────────────────────┘
//                                  │
//         ★ [Checkpoint: nextTick & Promise Microtasks Run]
//                                  │
//      ┌───────────────────────────▼───────────────────────────┐
//      │ 3. IDLE, PREPARE PHASE (Internal Only)                 │
//      │    • V8 Garbage Collection routines                   │
//      │    • libuv internal loop state maintenance            │
//      └───────────────────────────┬───────────────────────────┘
//                                  │
//         ★ [Checkpoint: nextTick & Promise Microtasks Run]
//                                  │
//      ┌───────────────────────────▼───────────────────────────┐
//  ┌───► 4. POLL PHASE                                         │
//  │   │    • fs.readFile() / fs.writeFile() callbacks         │
//  │   │    • http.createServer() inbound requests            │
//  │   │    • db.query() database responses                    │
//  │   └───────────────────────────┬───────────────────────────┘
//  │                               │
//  │      ★ [Checkpoint: nextTick & Promise Microtasks Run]
//  │                               │
//  │   ┌───────────────────────────▼───────────────────────────┐
//  │   │ 5. CHECK PHASE                                        │
//  │   │    • setImmediate(() => {}) callbacks                 │
//  │   └───────────────────────────┬───────────────────────────┘
//  │                               │
//  │      ★ [Checkpoint: nextTick & Promise Microtasks Run]
//  │                               │
//  │   ┌───────────────────────────▼───────────────────────────┐
//  │   │ 6. CLOSE CALLBACKS PHASE                              │
//  │   │    • socket.on('close', ...)                          │
//  │   │    • stream.on('close', ...)                          │
//  │   └───────────────────────────┬───────────────────────────┘
//  │                               │
//  │      ★ [Checkpoint: nextTick & Promise Microtasks Run]
//  │                               │
//  └───────────────────────────────┘ (Loop repeats if active handles remain)
 


// [ Current Executing Script / Phase Ends ] (synchornous code ends here)
//                    │
//                    ▼
//        1. process.nextTick Queue  ◄── Highest Microtask Priority
//                    │
//                    ▼
//        2. Promise / Microtask Queue
//                    │
//                    ▼
//        3. Event Loop Phases (Callback Queue / Macro-tasks)
//           (Timers -> Poll -> Check -> Close)



// 1. Timers (Callback Queue)
// setTimeout(() => console.log('⏱️ setTimeout'), 0);

// // 2. Check Phase (Callback Queue)
// setImmediate(() => console.log('🏃 setImmediate'));

// // 3. Promise Queue (Microtask)
// Promise.resolve().then(() => console.log('🔮 Promise.then'));

// // 4. nextTick Queue (Microtask)
// process.nextTick(() => console.log('⚡ process.nextTick'));

// console.log('▶️ Main Script Sync Log');


// ┌──────────────────────────────────────┐
// │  TIMERS PHASE (setTimeout callbacks)  │
// └──────────────────┬───────────────────┘
//                    │
//                    ▼  ◄── [ PHASE ENDS ] Toll Booth: Runs all nextTick & Promises
// ┌──────────────────────────────────────┐
// │  POLL PHASE   (I/O callbacks)        │
// └──────────────────┬───────────────────┘
//                    │
//                    ▼  ◄── [ PHASE ENDS ] Toll Booth: Runs all nextTick & Promises
// ┌──────────────────────────────────────┐
// │  CHECK PHASE  (setImmediate callbacks)│
// └──────────────────────────────────────┘

 const fs = require('fs');

// fs.readFile("1-child-process.js", () => {
//     setTimeout(() => console.log('io ⏱️ setTimeout'), 0);
//     setImmediate(() => console.log('io 🏃 setImmediate'));
    
//     Promise.resolve().then(() => console.log('io 🔮 Promise.then'));
//     process.nextTick(() => console.log('io ⚡ process.nextTick'));
// });





////

// Code Example
console.log('Start');

setTimeout(() => {  
  console.log('Set Timeout - 1');
  
  Promise.resolve().then(() => {
    console.log('Promise - 1');
  }).then(() => {
    console.log('Promise - 2');
  });

}, 0);

setImmediate(() => {
  console.log('Set Immediate');
});

process.nextTick(() => {
  console.log('Next Tick');
  // It's like an infinite loop point for microtask queue
  process.nextTick(() => console.log('Next Tick - nested'));
});

fs.readFile("./node/1-child-process.js", 'utf-8', (err, data) => {
  if (err) throw err;
  console.log('File Read');
});

console.log('End');

//fs.readFile operation is initiated (triggered) first, but its callback finishes 
// execution long after setImmediate has already run.

//start --> end --> Next Tick --> Next Tick - nested -->Set Timeout - 1 --> Promise - 1 --> 
//Promise - 2 -->File Read --> Set Immediate

for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}
//******************** */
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

