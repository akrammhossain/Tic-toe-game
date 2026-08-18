const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartButton = document.getElementById("restart");

let currentPlayer = "X";

let gameActive = true;

let gameState = ["", "", "", "", "", "", "", ""];

const winningConditions = [

    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],

    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],

    [0, 4, 8],
    [2, 4, 6]

];

function handleCellClick(event) {

    const clickedCell = event.target;

    const clickedIndex = clickedCell.getAttribute("data-index");

    if (gameState[clickedIndex] !== "" || !gameActive) {
        return;
    }

    gameState[clickedIndex] = currentPlayer;

    clickedCell.textContent = currentPlayer;

    clickedCell.classList.add(currentPlayer.toLowerCase());

    checkWinner();
}

function checkWinner() {

    let roundWon = false;

    for (let condition of winningConditions) {

        const a = condition[0];
        const b = condition[1];
        const c = condition[2];

        if (
            gameState[a] !== "" &&
            gameState[a] === gameState[b] &&
            gameState[b] === gameState[c]
        ) {

            roundWon = true;

            break;
        }
    }

    if (roundWon) {

        statusText.textContent =
            "🎉 Player " + currentPlayer + " Wins!";

        gameActive = false;

        return;
    }

    if (!gameState.includes("")) {

        statusText.textContent = "🤝 Game Draw!";

        gameActive = false;

        return;
    }

    changePlayer();
}

function changePlayer() {

    if (currentPlayer === "X") {

        currentPlayer = "O";

    } else {

        currentPlayer = "X";
    }

    statusText.textContent =
        "Player " + currentPlayer + "'s Turn";
}

function restartGame() {

    currentPlayer = "X";

    gameActive = true;

    gameState = ["", "", "", "", "", "", "", ""];

    statusText.textContent = "Player X's Turn";

    cells.forEach(cell => {

        cell.textContent = "";

        cell.classList.remove("x");

        cell.classList.remove("o");

    });
}

cells.forEach(cell => {

    cell.addEventListener("click", handleCellClick);

});

restartButton.addEventListener("click", restartGame);