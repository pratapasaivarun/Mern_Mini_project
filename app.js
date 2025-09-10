function showNote() {
  const input = document.getElementById("noteInput");
  const board = document.getElementById("board");

  // Display text inside the board
  board.innerText = input.value;
}

function makeBold() {
  const board = document.getElementById("board");
  board.style.fontWeight = "bold";
  board.style.color = "red";
}

function tryHTML() {
  const board = document.getElementById("board");
  // Wrap existing text inside <b> tag
  board.innerHTML = "<b>" + board.innerText + "</b>";
}

function clearBoard() {
  const board = document.getElementById("board");
  board.textContent = "";  // Empties the board
}

// (Optional Stretch Features)
function changePlaceholder() {
  const input = document.getElementById("noteInput");
  input.placeholder = "✨ Write your dream here ✨";
}

function changeColor(color) {
  const board = document.getElementById("board");
  board.style.color = color;
}
