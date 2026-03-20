let player1 = "";
let player2 = "";
let currentPlayer = "X";
let gameActive = true;

let cells = document.querySelectorAll(".cell");

// Start Game
document.getElementById("submit").addEventListener("click", function () {

    player1 = document.getElementById("player-1").value;
    player2 = document.getElementById("player-2").value;

    if (player1 === "" || player2 === "") {
        alert("Enter both player names");
        return;
    }

    document.getElementById("player-form").style.display = "none";
    document.getElementById("game").style.display = "block";

    document.querySelector(".message").textContent = `${player1}, you're up`;
});

// Click on cells
cells.forEach(cell => {
    cell.addEventListener("click", function () {

        if (cell.textContent !== "" || !gameActive) return;

        cell.textContent = currentPlayer;

        if (checkWinner()) {
            let winner = currentPlayer === "X" ? player1 : player2;

            document.querySelector(".message").textContent =
                `${winner} congratulations you won!`;

            gameActive = false;
            return;
        }

        currentPlayer = currentPlayer === "X" ? "O" : "X";

        let nextPlayer = currentPlayer === "X" ? player1 : player2;
        document.querySelector(".message").textContent =
            `${nextPlayer}, you're up`;
    });
});

// ✅ Winner logic + highlight
function checkWinner() {

    let values = [];
    cells.forEach(cell => values.push(cell.textContent));

    let winPatterns = [
        [0,1,2], [3,4,5], [6,7,8],
        [0,3,6], [1,4,7], [2,5,8],
        [0,4,8], [2,4,6]
    ];

    for (let i = 0; i < winPatterns.length; i++) {
        let [a, b, c] = winPatterns[i];

        if (
            values[a] !== "" &&
            values[a] === values[b] &&
            values[a] === values[c]
        ) {
            // 🎯 highlight winning cells
            cells[a].style.backgroundColor = "purple";
            cells[b].style.backgroundColor = "purple";
            cells[c].style.backgroundColor = "purple";

            cells[a].style.color = "white";
            cells[b].style.color = "white";
            cells[c].style.color = "white";

			
            return true;
        }
    }

    return false;
}