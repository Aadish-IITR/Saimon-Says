const bestScoreText = document.getElementById("best-score");

let bestScore = Number(localStorage.getItem("bestScore")) || 0;

bestScoreText.textContent = bestScore;

const colors = ["cyan", "yellow", "red", "green"];

let gameSequence = [];
let userSequence = [];

let level = 0;


let buttons = document.querySelectorAll(".game-board button");
let startButton = document.getElementById("start-btn");
const levelText = document.getElementById("level");
let statusText = document.getElementById("status");

startButton.addEventListener("click", startGame);

let acceptingInput = false;


function flashButton(color) {

    const button = document.querySelector(
        `[data-color="${color}"]`
    );

    
    button.classList.add("active");

    setTimeout(function() {
        button.classList.remove("active");
    }, 350);

}


function showSequence() {

    acceptingInput = false;

    statusText.textContent = "WatchCarefully!";

    gameSequence.forEach(function(color, index) {

        setTimeout(function() {

            flashButton(color);

        }, index * 650);

    });

    let totalTime = gameSequence.length * 650;

    setTimeout(function() {

        statusText.textContent = "Your Turn!";
        acceptingInput = true;

    }, totalTime);

}

function startGame() {

    startButton.disabled = true;
    startButton.textContent = "GAME IN PROGRESS";
    
    gameSequence = [];
    userSequence = [];

    level = 0;

    nextRound();


}

function nextRound() {

    userSequence = [];

    level++;

    levelText.textContent = level;

    let randomIndex = Math.floor(Math.random() * colors.length);

    let randomColor = colors[randomIndex];

    gameSequence.push(randomColor);

    statusText.textContent = "Watch the sequence!";

    showSequence();


}

buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        if(!acceptingInput) {
            return;
        }

        let clickedColor = this.dataset.color;

        flashButton(clickedColor);

        userSequence.push(clickedColor);

        checkAnswer(userSequence.length - 1);


    });

})


function checkAnswer(index) {

    if (userSequence[index] !== gameSequence[index]) {

        gameOver();
        return;
    }

    if (userSequence.length === gameSequence.length) {
        
        acceptingInput = false;

        statusText.textContent = "Correct! Get ready..."

        setTimeout(nextRound, 800);


    }
}


function gameOver() {
    
    acceptingInput = false;

    statusText.textContent = "Game Over! You have reached to Lever: " + level;

    startButton.disabled = false;
    startButton.textContent = "PLAY AGAIN";

    if (level > bestScore) {

        bestScore = level;

        localStorage.setItem("bestScore", bestScore);

        bestScoreText.textContent = bestScore;

    }

}