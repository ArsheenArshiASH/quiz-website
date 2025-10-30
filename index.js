const questions = [
    {question: "What kind of dragon is this ?" ,
     img: "./assets/ice-dragon.jpg",
     answers : ["Fire Dragon" , "Ice Dragon" , "Gold Dragon" , "Snow Dragon"],
     correct : "Ice Dragon"
    },
      {question: "What is the most common kind of attack associated with dragons ?" ,
     img: "./assets/fire-dragon.webp",
     answers : ["Smoke Breathing" , "Fire Breathing" , "Dragon Claw" , "Tail Attack"],
     correct : "Fire Breathing"
    },
      {question: "What part of dragon's body is known as Armour" ,
     img: "./assets/black-scaled-dragon.jpg",
     answers : ["Dragon's Scales" , "Dragon's Wings" , "Dragon's Tail" , "Dragon's Teeth"],
     correct : "Dragon's Scales"
    },
      {question: "Dragons are famously known for hoarding ?" ,
     img: "./assets/dragon-treasure.webp",
     answers : ["Human captives and livestock" , " Rare books" ,"Gold, gems, and other treasures", "None of the above"],
     correct : "Gold, gems, and other treasures"
    },
      {question: "Knights who kill dragons are called ? " ,
     img: "./assets/dragon-knight.jpg",
     answers : ["Dragon Slayers" , "Dragon Killers" , "Dragon Knights" , "None of the above"],
     correct : "Dragon Slayers"
    }
]
// questions done

// dom for quiz body
let questionEle = document.getElementById("question-element");
let questionImg = document.getElementById("question-img");
let answerUl = document.getElementById("answer-ul");
let nextBtn = document.getElementById("next");
let restartBtn = document.getElementById("restartBtn");

// for restating quiz n result

let quizCountainer = document.querySelector(".quiz-container");
let resultContainer =  document.querySelector(".result-container");
let right = document.getElementById("right");
let percentage = document.getElementById("percentage");
let message = document.getElementById("message");
let resultImg = document.getElementById("result-img");


// for changing question numbers

let quesNoEle = document.getElementById("question-update-no");
let totalNoEle = document.getAnimations("tatal-questions");

// counters for starting and moving to next question n for keeping track of ans
let counter = 0;
let correctAns = 0;
let wrongAns = 0;
let quesNo = 1;

loadQuestions();

// loading question 
function loadQuestions() {
let currentQuizObj = questions[counter];
// console.log(currentQuizObj)
questionEle.textContent = currentQuizObj.question;
questionImg.src = currentQuizObj.img;
answerUl.innerHTML = ""; // reseting ul

quesNoEle.innerHTML = quesNo;
totalNoEle.innerHTML = questions.length;
nextBtn.classList.add("hidden"); /*adding again cuz once you click an option next question will have next button visible*/
resultContainer.classList.add("hidden"); //after restarting quiz
quizCountainer.classList.remove("hidden");  //after restarting quiz

currentQuizObj.answers.forEach((opt , i) => {
let li = document.createElement("li");
let input = document.createElement("input");
let label = document.createElement("label");
let inputId =`option${i+1}`;
input.type = "radio";
input.name = "options";
input.id = inputId;
input.value = opt;

// function for checking answers
input.addEventListener("change" , () => checkAnswer(opt , label)); //opt is above option
label.htmlFor = inputId;
label.textContent = opt;

li.appendChild(input)
li.appendChild(label);
answerUl.appendChild(li)

// console.log(answerUl)
});

}

// checking answers
function checkAnswer(selected , label) {
let correctOpt = questions[counter].correct;
let labels = answerUl.querySelectorAll("label");
nextBtn.classList.remove("hidden");//display next btn when user select one option
// console.log(selected);
// console.log(label)
labels.forEach(l => l.classList.add("disable"));
answerUl.querySelectorAll("input").forEach(input => input.classList.add("disable"))
//answerUl.querySelectorAll("input").forEach(inp => ( inp.disabled = true)) will diable all;
if(selected === correctOpt) {
  label.closest("li").classList.add("correctAns");
  correctAns++;
}else{
  label.closest("li").classList.add("wrongAns");
  wrongAns++
  labels.forEach(l => {
    if (l.textContent === correctOpt) {
      l.closest("li").classList.add("correctAns")
    }
  })
}
};

// changing questions

nextBtn.addEventListener("click" , moveToNext);

function moveToNext() {
counter++;
quesNo++
timeLeft = 10 ;

if(counter < questions.length) {
  loadQuestions();
  timerId = setInterval(countdown, 1000);

}else{
  quizCountainer.classList.add("hidden");
  resultContainer.classList.remove("hidden")
  timeLeft = 10;
  showResult()
  counter = 0;
  correctAns = 0;
  quesNo = 1;


}

}
// show result
function showResult() {
  right.innerHTML = correctAns;
  let per = (correctAns/questions.length)*100 
  percentage.innerHTML = per + "%";
  clearInterval(timerId);
  if(per >= 80){
    message.innerHTML = "You are  a dragon slayer!"
    resultImg.src = "./assets/dragon-slayes.jpg"
  }else {
    message.innerHTML = "You were eaten by the dragon"
    resultImg.src = "./assets/eaten-dragon.jpg"
  }
}

//restart quiz
restartBtn.addEventListener("click" , loadQuestions);

// timer

let timeLeft = 10;
let timerId = setInterval(countdown, 1000);

function countdown() {
  if (timeLeft === 0) {
    clearTimeout(timerId);
    document.getElementById("timeShown").innerHTML = ` Time Left : 10s`;
    moveToNext()
  } else {
    timeLeft--;
    document.getElementById("timeShown").innerHTML = ` Time Left : ${timeLeft}s`;
   
  }
}
console.log(timerId)



