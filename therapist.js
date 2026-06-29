// ==========================
// ONLINE THERAPIST GAME
// ==========================


const textBox =
document.getElementById("textBox");


const choices =
document.getElementById("choices");


const status =
document.getElementById("status");





let answers = {};

let step = 0;






const questions = [


{

question:
"How are you feeling today?",


answers:[
"Happy",
"Stressed",
"Sad",
"Tired"
]

},



{

question:
"What is bothering you the most?",


answers:[
"School",
"Friends",
"Work",
"Nothing"
]

},



{

question:
"How strong is this feeling?",


answers:[
"A little",
"Medium",
"A lot"
]

},



{

question:
"What usually helps you feel better?",


answers:[
"Music",
"Games",
"Talking",
"Being alone"
]

}



];








function startGame(){


step = 0;

answers = {};


status.textContent =
"Playing";


showQuestion();


}









function showQuestion(){



let current =
questions[step];



textBox.innerHTML =
current.question;




choices.innerHTML = "";





current.answers.forEach(answer=>{



let button =
document.createElement("button");



button.textContent =
answer;



button.onclick = ()=>{


answers[step] =
answer;



step++;



if(step < questions.length){


showQuestion();


}else{


showResult();


}



};




choices.appendChild(button);



});



}









function showResult(){



status.textContent =
"Finished";



let result = "";




if(
answers[0] === "Stressed"
||
answers[2] === "A lot"
){


result =
"You seem to be dealing with a lot right now.<br><br>Try taking a short break, organizing your thoughts, and focusing on one thing at a time.";



}




else if(
answers[0] === "Sad"
){


result =
"It sounds like you may need some support.<br><br>Talking to someone you trust or writing down your feelings can help.";



}




else{


result =
"You seem to be doing okay.<br><br>Keep taking care of yourself and continue doing things that make you feel positive.";



}







textBox.innerHTML =
result;




choices.innerHTML = "";





let restart =
document.createElement("button");


restart.textContent =
"Restart";



restart.onclick =
startGame;



choices.appendChild(restart);



}









// START BUTTON

choices
.querySelector("button")
.onclick =
startGame;