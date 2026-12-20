// WK 10 - Weekly Labs Challenge

const PCScore = document.getElementById("PCScore");
const PlayerScore = document.getElementById("PlayerScore");
const PlayerLives = document.getElementById("PlayerLives");
const PlayerNumberGuessScore = document.getElementById("PlayerNumberGuessScore");

const RockButton = document.getElementById("RockButton");
const PaperButton = document.getElementById("PaperButton");
const ScissorsButton = document.getElementById("ScissorsButton");
const Print99BottlesOfBeerButton = document.getElementById("Print99BottlesOfBeerButton");
const PlayerNumberGuessButton = document.getElementById("PlayerNumberGuessButton");

const GameResultMessage = document.getElementById("GameResultMessage");
const BottlesOfBeerLyrics = document.getElementById("BottlesOfBeerLyrics"); 
const PCRandomNumbersList = document.getElementById("PCRandomNumbersList");
const PCRandomNumbersListCorrectGuessCountDisplay = document.getElementById("PCRandomNumbersListCorrectGuessCountDisplay");

const PlayerNumberGuess = document.getElementById("PlayerNumberGuess");

GameResultMessage.hidden = true;
BottlesOfBeerLyrics.hidden = true;
PCRandomNumbersList.hidden = true;
PCRandomNumbersListCorrectGuessCountDisplay.hidden = true;

let PCScoreUpdate = (0);
let PlayerScoreUpdate = (0);
let PlayerLivesUpdate = (3);

let PlayerNumberGuessScoreCount = (0);
let PCRandomNumbers=[]; 

RockButton.addEventListener("click", function(event) {

    event.preventDefault();

    let PCNumber = Math.floor(Math.random() * 3);

    if (PCNumber==0 && PlayerLivesUpdate>0) { // If pick Rock and PC picks Rock

        GameResultMessage.hidden = false;
        GameResultMessage.innerHTML = ("PC has picked: Rock. <br> You Picked: Rock <br> It's a Draw!");
        GameResultMessage.style.backgroundColor = "White";
    }
    else if (PCNumber==1 && PlayerLivesUpdate>0) { // If pick Rock and PC picks Paper

        GameResultMessage.hidden = false;
        GameResultMessage.innerHTML = ("PC has picked: Paper. <br> You Picked: Rock <br> You Lose!");
        GameResultMessage.style.backgroundColor = "red";

        PlayerLivesUpdate = (PlayerLivesUpdate-1);
        PlayerLives.innerHTML = ("Player Lives: "+PlayerLivesUpdate);
        PCScoreUpdate = (PCScoreUpdate+1);
        PCScore.innerHTML = ("PC Score: "+PCScoreUpdate);
    }
    else if (PCNumber==2 && PlayerLivesUpdate>0) { // If pick Rock and PC picks Scisscors

        GameResultMessage.hidden = false;
        GameResultMessage.innerHTML = ("PC has picked: Scisscors. <br> You Picked: Rock <br> You Win!");
        GameResultMessage.style.backgroundColor = "green";

        PlayerScoreUpdate = (PlayerScoreUpdate+1);
        PlayerScore.innerHTML = ("Player Score: "+PlayerScoreUpdate);
    }
    else {

        GameResultMessage.hidden = false;
        GameResultMessage.innerHTML = ("You've ran out of lives! Refresh the page to play again!");
        GameResultMessage.style.backgroundColor = "Gray";
    }

});

PaperButton.addEventListener("click", function(event) {

    event.preventDefault();

    let PCNumber = Math.floor(Math.random() * 3);

    if (PCNumber==0 && PlayerLivesUpdate>0) { // If pick Paper and PC picks Rock

        GameResultMessage.hidden = false;
        GameResultMessage.innerHTML = ("PC has picked: Rock. <br> You Picked: Paper <br> You Win!");
        GameResultMessage.style.backgroundColor = "green";
        
        PlayerScoreUpdate = (PlayerScoreUpdate+1);
        PlayerScore.innerHTML = ("Player Score: "+PlayerScoreUpdate);
    }
    else if (PCNumber==1 && PlayerLivesUpdate>0) { // If pick Paper and PC picks Paper

        GameResultMessage.hidden = false;
        GameResultMessage.innerHTML = ("PC has picked: Paper. <br> You Picked: Paper <br> It's a Draw!");
        GameResultMessage.style.backgroundColor = "White";

    }
    else if (PCNumber==2 && PlayerLivesUpdate>0) { // If pick Paper and PC picks Scisscors

        GameResultMessage.hidden = false;
        GameResultMessage.innerHTML = ("PC has picked: Scisscors. <br> You Picked: Paper <br> You Lose!");
        GameResultMessage.style.backgroundColor = "red";
        
        PlayerLivesUpdate = (PlayerLivesUpdate-1);
        PlayerLives.innerHTML = ("Player Lives: "+PlayerLivesUpdate);
        PCScoreUpdate = (PCScoreUpdate+1);
        PCScore.innerHTML = ("PC Score: "+PCScoreUpdate);
    }
    else {

        GameResultMessage.hidden = false;
        GameResultMessage.innerHTML = ("You've ran out of lives! Refresh the page to play again!");
        GameResultMessage.style.backgroundColor = "Gray";
    }

});

ScissorsButton.addEventListener("click", function(event) {

    event.preventDefault();

    let PCNumber = Math.floor(Math.random() * 3);

    if (PCNumber==0 && PlayerLivesUpdate>0) { // If pick Scisscors and PC picks Rock

        GameResultMessage.hidden = false;
        GameResultMessage.innerHTML = ("PC has picked: Rock. <br> You Picked: Scisscors <br> You Lose!");
        GameResultMessage.style.backgroundColor = "red";
        
        PlayerLivesUpdate = (PlayerLivesUpdate-1);
        PlayerLives.innerHTML = ("Player Lives: "+PlayerLivesUpdate);
        PCScoreUpdate = (PCScoreUpdate+1);
        PCScore.innerHTML = ("PC Score: "+PCScoreUpdate);
    }
    else if (PCNumber==1 && PlayerLivesUpdate>0) { // If pick Scisscors and PC picks Paper

        GameResultMessage.hidden = false;
        GameResultMessage.innerHTML = ("PC has picked: Paper. <br> You Picked: Scisscors <br> You Win!");
        GameResultMessage.style.backgroundColor = "green";
        
        PlayerScoreUpdate = (PlayerScoreUpdate+1);
        PlayerScore.innerHTML = ("Player Score: "+PlayerScoreUpdate);
    }
    else if (PCNumber==2 && PlayerLivesUpdate>0) { // If pick Scisscors and PC picks Scisscors

        GameResultMessage.hidden = false;
        GameResultMessage.innerHTML = ("PC has picked: Scisscors. <br> You Picked: Scisscors <br> It's a Draw!");
        GameResultMessage.style.backgroundColor = "White";
    }
    else {

        GameResultMessage.hidden = false;
        GameResultMessage.innerHTML = ("You've ran out of lives! Refresh the page to play again!");
        GameResultMessage.style.backgroundColor = "Gray";
    }

});


// 99 Bottles of Beer Print

Print99BottlesOfBeerButton.addEventListener("click", function(event) {

    event.preventDefault();
    BottlesOfBeerLyrics.innerHTML = "";

    for (let i=99; i>-1 ;i--) {

        if (i>2) {

        BottlesOfBeerLyrics.hidden = false;
        BottlesOfBeerLyrics.innerHTML += (i+" bottles of beer on the wall, "+i+" bottles of beer. Take one down and pass it around, "+(i-1)+" bottles of beer on the wall"+"</br>");
        }

        else if (i==2) {

        BottlesOfBeerLyrics.hidden = false;
        BottlesOfBeerLyrics.innerHTML += (i+" bottles of beer on the wall, "+i+" bottles of beer. Take one down and pass it around, "+(i-1)+" bottle of beer on the wall"+"</br>");
        }

        else if (i==1) {

        BottlesOfBeerLyrics.hidden = false;
        BottlesOfBeerLyrics.innerHTML += (i+" bottle of beer on the wall, "+i+" bottle of beer. Take one down and pass it around, no more bottles of beer on the wall"+"</br>");            
        }

        else if (i==0) {

        BottlesOfBeerLyrics.hidden = false;
        BottlesOfBeerLyrics.innerHTML += ("No more bottles of beer on the wall, no more bottles of beer. Go to the store and buy some more, 99 bottles of beer on the wall"+"</br>");  
        }
    };

});


//Random Number Guesser

PlayerNumberGuessButton.addEventListener("click", function(event) {

    event.preventDefault();
    let PlayerNumberGuessInput = PlayerNumberGuess.value;
    let PCRandomNumbersListCorrectGuessCount = 0;

    PCRandomNumbersList.hidden = false;
    PCRandomNumbersList.innerHTML = "";

    PCRandomNumbersListCorrectGuessCountDisplay.hidden = false;
    PCRandomNumbersListCorrectGuessCountDisplay.innerHTML = "";

    let PCRandomNumbers=[];
    for (let i=0; i<5; i++) {

       PCRandomNumbers[i] = (Math.floor(Math.random() * 10))+1;
 
       PCRandomNumbersList.innerHTML += ("Random Number "+(i+1)+" is: "+PCRandomNumbers[i]+"</br>");

       if (PlayerNumberGuessInput == PCRandomNumbers[i]) {

        PCRandomNumbersListCorrectGuessCount += (1);
        PCRandomNumbersListCorrectGuessCountDisplay.innerHTML = ("Your guessed number appeared "+PCRandomNumbersListCorrectGuessCount+" times!");
        
       }
       else {

        PCRandomNumbersListCorrectGuessCountDisplay.innerHTML = ("Your guessed number appeared "+PCRandomNumbersListCorrectGuessCount+" times!"); 
       }
    }

    PlayerNumberGuessScoreCount += PCRandomNumbersListCorrectGuessCount;
    PlayerNumberGuessScore.innerHTML = ("Player Score: "+PlayerNumberGuessScoreCount);

});