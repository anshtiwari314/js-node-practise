# what is control flow in nodejs 
sync & async code flow 
handling async 3 ways 

1. callback ,2. promises ,3. async await

# what is even driven programming in nodejs 

# disadvantage of nodejs 
1. single threaded can't handle heavy computed task cuz it will block the thread & event loop
2. it support aysc code & to handle it using callback which can create callback hell like situations 
3. npm is community driven , any can publish their package to npm , if a popular package is infect with a maicious code then many systems can compromised 
4. less mature to ORM ( Object-Relational Mapping) tools,  like prisma 
5. Lack of Strong Type Safety (JavaScript's Dynamic Nature)
6. Heavily Dependent on Single-Core Hardware Performance , or dev has to use clusters module 
7. High Memory Footprint for Concurrent Long-Lived Connections , if many users connected ws connections then it can bloat , go & rust uses memory much efficiently then node do , & have smaller footprint per connection 

# streams in node 
APIs designed to process data piece-by-piece (in chunks) rather than loading entire datasets into memory at once

## buffer 
class designed to handle and manipulate raw binary data directly outside of the V8 JavaScript engine

 it means the memory is managed directly by Node.js (via C++) in the system's RAM, rather than inside the standard sandbox managed by Google's V8 JavaScript engine

 the V8 engine has a strict, built-in memory limit for its heap
 
 (the space where JavaScript objects, strings, variables, and closures live).

If you try to read a massive 5 GB video file directly into a standard JavaScript array or string inside V8, your application will violently crash with an Out of Memory error 

## what is mvc 
a popular software architectural design pattern used to build user interfaces and web applications. 

It divides an application into three interconnected parts to separate business logic from the user-facing presentation.

## bodyParser 
body-parser is a Node.js middleware that extracts the raw body portion 
of an incoming HTTP request stream and 
parses it into an easily readable JavaScript object 
available under req.body

## ejs in node (Embedded JavaScript templates)
It is a simple template engine used in Node.js to generate dynamic HTML pages.

When a user requests a page, the Node.js server executes the JavaScript inside the template, injects the results into the HTML, and sends a fully built web page back to the user.

## debounce & throttle 
in throttle 
u can only call the same function only after certain time after first call (threshold)

debounce resets time every call 

## event drive programming 
Event-driven programming is a development paradigm where the execution flow of an application is determined by events.

such as user actions (mouse clicks, key presses), sensor outputs, or messages from other programs.

Instead of waiting for tasks to finish sequentially (blocking the program), 
 
Node.js registers a listener, continues executing other tasks, and reacts immediately when an event occurs.