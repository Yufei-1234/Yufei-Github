// The eight words and their sound files
var words = ["BOOM!", "shhh...", "CLICK.", "BZZZZ", "POP!", "DING", "WHOOSH", "TAP TAP"];
var sounds = ["boom", "shhh", "click", "bzzzz", "pop", "ding", "whoosh", "tap"];

var mainContent = document.querySelector("main");

// Create a button for each sound
for (let i = 0; i < words.length; i++) {
  let tile = document.createElement("button");
  tile.id = sounds[i];
  tile.classList.add("tile");
  tile.textContent = words[i];

  let audio = new Audio("audio/" + sounds[i] + ".wav");

  // Play the sound when the button is clicked
  tile.addEventListener("click", function() {
    audio.currentTime = 0;
    audio.play();
  });

  mainContent.appendChild(tile);
}
