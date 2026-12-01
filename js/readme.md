## https://github.com/sudheerj/javascript-interview-questions

## https://github.com/greatfrontend/top-javascript-interview-questions


## event delegation 
Event delegation is a JavaScript pattern where you attach a single event listener to a parent element instead of adding separate listeners to multiple child elements.

It takes advantage of Event Bubbling—the process where an event triggered on a child element travels (bubbles) up the DOM tree through its parents.


The Problem It Solves

Imagine you have a list of 100 items, and you want to trigger an action when any item is clicked.

• The Bad Way: Loop through all 100 items and attach 100 individual event listeners. This uses excessive memory and slows down the browser. Furthermore, if you dynamically add new items to the list later, they won't have listeners attached.

• The Good Way (Event Delegation): Attach one listener to the wrapper <ul> element. When a <li> is clicked, the click event bubbles up to the <ul>, where your single listener handles it.

## what is polyfill 
A polyfill is a piece of code (usually JavaScript on the web) used to provide modern functionality to older web browsers that do not natively support it
