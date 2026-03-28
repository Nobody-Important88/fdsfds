document.getElementById('inputBox').addEventListener('keydown', function(event) {
    document.getElementById('message').textContent = `Key down: ${event.key}`;
});

document.getElementById('inputBox').addEventListener('keyup', function(event) {
    document.getElementById('message').textContent = `Key up: ${event.key}`;
});

//Explanation:
//HTML: A simple structure with an input field and a p element to display messages.
//CSS: Styles to make the text and input field visually appealing and centered.
//JavaScript:
//Two event listeners are added to the input box.
//The keydown event triggers when a key is pressed down, updating the paragraph to show which key was pressed.
//The keydown event listener updates the div to show which key is currently pressed.
//The keyup event listener updates the div when a key is released.
//The keyup event triggers when the key is released, updating the paragraph to show the key has been released.