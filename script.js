// Game state
let playerName = "Adventurer";
let health = 10;
let points = 0;
let inventory = [];

const gameDiv = document.getElementById("game");
const choicesDiv = document.getElementById("choices");
const statusDiv = document.getElementById("status");

function updateStatus() {
    statusDiv.innerHTML = `Health: ${health} | Points: ${points} | Inventory: ${inventory.join(", ") || "Empty"}`;
}

function showMessage(message) {
    gameDiv.innerHTML = message;
}

function clearChoices() {
    choicesDiv.innerHTML = "";
}

function addChoice(text, callback) {
    const btn = document.createElement("button");
    btn.textContent = text;
    btn.className = "choice-btn";
    btn.onclick = callback;
    choicesDiv.appendChild(btn);
}

// Game functions
function startGame() {
    playerName = prompt("Enter your name, brave adventurer:") || "Adventurer";
    updateStatus();
    showMessage(`Hello ${playerName}! Your journey begins...`);
    clearChoices();
    addChoice("Start Adventure", crossroads);
}

function crossroads() {
    showMessage("You are at a fork in the road. Do you go left or right?");
    clearChoices();
    addChoice("Left", leftPath);
    addChoice("Right", rightPath);
}

function leftPath() {
    showMessage("You went left and encountered a friendly wizard who offers a magic potion.");
    clearChoices();
    addChoice("Drink the potion", () => {
        health += 5;
        points += 10;
        inventory.push("Magic Potion");
        updateStatus();
        treasureRoom();
    });
    addChoice("Save potion for later", () => {
        inventory.push("Magic Potion");
        updateStatus();
        treasureRoom();
    });
}

function rightPath() {
    showMessage("You went right and fell into a trap! Lose 5 health and 5 points.");
    health -= 5;
    points -= 5;
    updateStatus();
    if (health <= 0) {
        gameOver("You are too weak to continue. Game Over!");
    } else {
        treasureRoom();
    }
}

function treasureRoom() {
    showMessage("You found a treasure chest! Do you want to open it?");
    clearChoices();
    addChoice("Open the chest", () => {
        points += 20;
        inventory.push("Treasure");
        updateStatus();
        gameOver("You take the treasure! Your adventure ends here.");
    });
    addChoice("Leave it", () => {
        gameOver("You leave the treasure and end your adventure safely.");
    });
}

function gameOver(finalMessage) {
    showMessage(finalMessage + `<br><br>Final Health: ${health}<br>Final Points: ${points}<br>Inventory: ${inventory.join(", ") || "Empty"}`);
    clearChoices();
    addChoice("Play Again", () => {
        // Reset game
        health = 10;
        points = 0;
        inventory = [];
        startGame();
    });
}

// Start the game on page load
startGame();
