//Event delegation is a JavaScript pattern where you attach a single event listener to a 
// parent element instead of adding separate listeners to multiple child elements.

const todoList = document.getElementById('todo-list');

// Attach a single listener to the parent
todoList.addEventListener('click', function(event) {
  // Check if the actual clicked element (event.target) is an 'LI'
  if (event.target.tagName === 'LI') {
    console.log('You clicked on item:', event.target.innerText);
    event.target.classList.toggle('completed');
  }
});