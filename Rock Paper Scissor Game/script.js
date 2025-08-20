let userScore = 0;//variable for userscore
let compScore = 0;//variable for compscore

const choices = document.querySelectorAll(".choice");//in this line we select all choice div by class
const msg = document.querySelector("#msg");//in this line we select msg div by id

const userScorePara = document.querySelector("#user-score");//in this line we select msg card
const compScorePara = document.querySelector("#comp-score");//in this line we select msg card

const genCompChoice = () => {                     //this is fuction for generate comchoice
  const options = ["rock", "paper", "scissors"]; //this is array 
  const randIdx = Math.floor(Math.random() * 3);//this line is for creating a random number and math.floor is used to generate number without decimal value
  return options[randIdx];// this is used random number as array index and return array value index wise
};

const drawGame = () => {                        //this function is call if game is draw
  msg.innerText = "Game was Draw. Play again."; //this changes a massege if game was draw
  msg.style.backgroundColor = "#081b31";   //set background color
};

const showWinner = (userWin, userChoice, compChoice) => {   // this line show winner
  if (userWin) {  
    userScore++;  // increased userscore by 1
    userScorePara.innerText = userScore; 
    msg.innerText = `You win! Your ${userChoice} beats ${compChoice}`;
    msg.style.backgroundColor = "green";//set background color
  } else {
    compScore++;// increased compscore by 1
    compScorePara.innerText = compScore;
    msg.innerText = `You lost. ${compChoice} beats your ${userChoice}`;
    msg.style.backgroundColor = "red";//set background color
  }
};
//this block of is main logic in which we check and comapre both user and comp choices
const playGame = (userChoice) => {
  //Generate computer choice
  const compChoice = genCompChoice();

  if (userChoice === compChoice) {
    //Draw Game
    drawGame();
  } else {
    let userWin = true;
    if (userChoice === "rock") {
      //scissors, paper
      userWin = compChoice === "paper" ? false : true;//nested condition
    } else if (userChoice === "paper") {
      //rock, scissors
      userWin = compChoice === "scissors" ? false : true;
    } else {
      //rock, paper
      userWin = compChoice === "rock" ? false : true;
    }
    showWinner(userWin, userChoice, compChoice);
  }
};

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    playGame(userChoice);
  });
});