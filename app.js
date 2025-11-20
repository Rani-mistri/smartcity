
let btn=document.querySelector("#cross")
let modelDivElement=document.querySelector(".modelDiv");
let closeFormBtn=document.querySelector(".formHeading h2 span");

btn.addEventListener("click",()=>{
modelDivElement.style.top="40%"
})

closeFormBtn.addEventListener("click",()=>{
modelDivElement.style.top="-1000px"
})




// -----------------LIGHBOXMODEL--------------

let gallryMidElement = document.querySelector(".gallryMid");
let overlayElement = document.querySelector(".overlay");
let lightBoxElement = document.querySelector('.lightBox');
let lightBoxElementIMG = document.querySelector('.lightBox img');
let closeBtn=document.querySelector('.lightBox span');

gallryMidElement.addEventListener("click", (event) =>{
    if(event.target.src){
         let currentSrc = event.target.src
         overlayElement.classList.add('overlayShow')
         lightBoxElement.classList.add('lightBoxShow') 
         lightBoxElementIMG.src  = currentSrc
    }
})

closeBtn.addEventListener("click", (event) =>{
         overlayElement.classList.remove('overlayShow')
         lightBoxElement.classList.remove('lightBoxShow') 
})

overlayElement.addEventListener('click',()=>{
     overlayElement.classList.remove('overlayShow')
     lightBoxElement.classList.remove('lightBoxShow')
})

lightBoxElement.addEventListener("click",(e)=>{
    e.stopPropagation() //parent ki propery child pe nahi chalegi
})

// -----------------FAQ-SHOW_HIDE--------------


let allQuestions=document.querySelectorAll(".faqIteams h2")
allQuestions.forEach((question,index)=>{
question.addEventListener("click",()=>{
    allQuestions.forEach((Q,i)=>{
        if(index!=i){
            Q.lastElementChild.innerHTML="-"
            Q.nextElementSibling.classList.remove("showAns")
        }
    })

    // clicked  qustions
    if(question.lastElementChild.innerHTML=="-"){
        question.lastElementChild.innerHTML="+"
    }
    else{
        question.lastElementChild.innerHTML="-"
    }
        question.nextElementSibling.classList.toggle('showAns')
    })
})

// document.addEventListener("DOMContentLoaded", function () {
//     let allQuestions = document.querySelectorAll(".faqIteams h2");

//     allQuestions.forEach((question, index) => {
//       question.addEventListener("click", () => {
//         // close all other answers
//         allQuestions.forEach((q, i) => {
//           if (i !== index) {
//             q.querySelector("span").textContent = "-";
//             q.nextElementSibling.classList.remove("showAns");
//           }
//         });

//         // toggle clicked answer
//         const span = question.querySelector("span");
//         const answer = question.nextElementSibling;

//         if (answer.classList.contains("showAns")) {
//           span.textContent = "-";
//           answer.classList.remove("showAns");
//         } else {
//           span.textContent = "+";
//           answer.classList.add("showAns");
//         }
//       });
//     });
//   });

// -----------------FAQ-SHOW_HIDE--------------

let micon=document.querySelector('.micon');
let headerLeft=document.querySelector('.headerLeft')

micon.addEventListener("click",()=>{
    headerLeft.classList.toggle('showMenu')
    micon.classList.toggle('fa-bars')
    micon.classList.toggle('fa-xmark')
})
