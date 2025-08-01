let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice"); //selected all 3 r,p,scissors.
const msg = document.querySelector("#msg");

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

const genCompChoice = () => {
    // now computer randomly choose bw r,p,s
  const options = ["rock", "paper", "scissors"];// for that we'll store them in array.
  const randIdx = Math.floor(Math.random() * 3);
  return options[randIdx];
};

//draw message
const drawGame = () => {
  console.log("Game was Draw :( ");
  msg.innerText = "Oops Match was Draw! ";
  msg.style.backgroundColor = "#0fa3b1";
  msg.style.color = "#b5e2fa"; // for text color.

};

// user and comp message.

const showWinner = (userWin, userChoice, compChoice) => {
  if (userWin) {

    userScore++; //IF USER WIN VALUE UPDATE BT +1.
    userScorePara.innerText = userScore; //THE INNER TEXT OF USER WILL BE UPDATE FROM 0 TO 1,2,3,4,5 etc...
    console.log("You Win :) ");
    msg.innerText = `Congratulations You Win :) Your ${userChoice} beats ${compChoice}`;
    msg.style.backgroundColor = "#38b000";
    msg.style.color = "#9ef01a";

  } else {
    compScore++; //IF COMP WIN VALUE UPDATE BT +1.
    compScorePara.innerText = compScore; //THE INNER TEXT OF COMP WILL BE UPDATE FROM 0 TO 1,2,3,4,5 etc...
    console.log("You Loss :( ");
    msg.innerText = `Bad Luck You Loss :( ${compChoice} beats your ${userChoice}`;
    msg.style.backgroundColor = "#d00000";
    msg.style.color = "#f2e8cf";

  }
};

const playGame = (userChoice) => {
    console.log("user choice = ", userChoice);
    //Generate computer choice
  
    const compChoice = genCompChoice();
    console.log("comp choice = ", compChoice);

    //Draw Condition

    if (userChoice === compChoice) {
    //Draw Game
    drawGame();

  } else {
    let userWin = true;
    //turnery statement is used in if else if statement.                               
    if (userChoice === "rock") {
      //scissors, paper
      userWin = compChoice === "paper" ? false : true;
                                    //  paper :scissor;
    } else if (userChoice === "paper") {
      //rock, scissors
      userWin = compChoice === "scissors" ? false : true;
                                        //scissors : paper;
    } else { //(userChoice === "scissors") {
      //rock, paper
      userWin = compChoice === "rock" ? false : true;
                                       //paper: rock;
    }
    showWinner(userWin, userChoice, compChoice);
  }
};

choices.forEach((choice) => {
    // console.log(choice);
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id"); //for access id.
    //console.log("Choice was clicked", userChoice);// show whcich was clicked.
    playGame(userChoice);
  });
});