

let userScore = 0;
let botScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userscorepara = document.querySelector("#User-score");
const botscorepara = document.querySelector("#Bot-score");


const genbotChoice=()=>{
    const options =["rock" ,"paper", "scissors"];
    const randINDEX= Math.floor(Math.random() * 3);
    return options[randINDEX];
};
const drawGame =(botChoice)=>
{   
    msg.innerText=`DRAW! Bot also chooses ${botChoice}`;
    msg.style.backgroundColor="blue";
};
const showWinner =(userwin , botChoice)=>{
if(userwin){
    userScore++;
    userscorepara.innerText = userScore;
    console.log("YAY! YOU WON..");
    msg.innerText=`YOU WON! Bot chooses ${botChoice}`;
     msg.style.backgroundColor="green";
}
else{
    botScore++;
    botscorepara.innerText = botScore;
    console.log("OOPS! YOU LOSE..");
    msg.innerText=`YOU LOSE! Bot chooses ${botChoice}`;
     msg.style.backgroundColor="red";
}
}
const playGame = (userChoice) =>
{
    console.log("user choice:" ,userChoice );
    const botChoice = genbotChoice();
    console.log("bot choice:" ,botChoice );
    if(userChoice === botChoice){drawGame();}
    else {
        let userwin = true ;
        if(userChoice === "rock"){
            userwin = botChoice ==="paper" ? false : true;
        }
    else if(userChoice === "paper"){
        userwin = botChoice ==="scissors" ? false : true; }
    
    else { 
        userwin = botChoice === "rock"? false : true;
    }
    showWinner(userwin , botChoice);
} 
};
choices.forEach((choice)=>{
    choice.addEventListener("click", () =>{
       const userChoice = choice.getAttribute("id");
       playGame(userChoice);
   
});
});