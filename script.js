let roundNo = 1;
let score1;
let score2;
let player1;
let player2;
// _________________________________________________________________________________________
//  Screen 1

let cat = document.getElementById('Category');
let cat1 = document.getElementById('music');
let cat2 = document.getElementById('Science');
let cat3 = document.getElementById('Art and Literature');
let cat4 = document.getElementById('Sports and Leisure');
let cat5 = document.getElementById('Film and TV');
let cat6 = document.getElementById('General Knowledge');
let name1 = document.getElementById('player1');
let name2 = document.getElementById('player2');
let btn = document.getElementById('startGame');
let screen1 = document.getElementById('screen1');
btn.addEventListener('click',function(){
    player1 = name1.value;
    player2 = name2.value;
    if(player1==='' || player2===''){
        error.innerText = 'Names must not be empty';
        error.style.color='red';
    }else if(player1===player2){
        error.innerText = 'Names must be unique';
        error.style.color='red';
    }else{
        screen1.classList.add("hidden");
        screen2.classList.remove("hidden");
    }
});

// _________________________________________________________________________________________________________
// screen 2 -

let msg = document.getElementById('msg');
let screen2 = document.getElementById('Screen2');
let screen3 = document.getElementById('Screen3');
screen2.classList.add('hidden');
let categories = document.getElementById('Category');
screen3.classList.add('hidden');
let button = document.getElementById('btn');
let startBtn = document.getElementById('startRound');
let screen4 = document.getElementById('screen4');
screen4.classList.add('hidden');
let screen5 = document.getElementById('Screen5');
screen5.classList.add('hidden');

screen1.classList.add('center-container');
screen2.classList.add('center-container');
screen3.classList.add('center-container');
screen4.classList.add('center-container');
screen5.classList.add('center-container');

let nextRound = document.getElementById('nextRound');
let endGame = document.getElementById('gameQuit');
let i=0;
let listQues;
let listQues1;
let diffLevel = ['easy','easy','medium','medium','hard','hard',];
let easy;
let medium;
let hard;
let catValue;
let index;


button.addEventListener('click',function(){
    listQues=[];
    catValue = categories.value;
    for(let i=0; i<6;i++){
        easy = [];   //an empty list to store questions from listQues to this list if they are of easy level and then push to listQues1.
        medium=[];
        hard=[];
        fetchData(diffLevel[i],catValue);
        // fetchData(diffLevel[i],catValue);
    }
    
});
// fetch function where we call trivia api to fetch question based on categories we give one by one ,
// limit set to one only , and then separating question to categories based on easy, medium and hard level. the by 
// first we are storing questions data in listQues then we filter it based on levels easy,medium and hard.
// and then sending or pushing it in new array called listQues1.

function fetchData(diff,cat){
    i=0;
    fetch(`https://the-trivia-api.com/v2/questions?categories=${cat}&difficulties=${diff}&limit=1`)
    .then(function(response){
    if(!response.ok){
        throw new Error(`HTTP Error : ${response.status}`);
    }
    return response.json();
})
.then(function(data){
    let obj = {};
    let dataValue = data;
    obj.category = dataValue[0].category;
    obj.correctAnswer = dataValue[0].correctAnswer;
    obj.difficulty = dataValue[0].difficulty;
    obj.question = dataValue[0].question.text;
    obj.options = dataValue[0].incorrectAnswers;

    // set value of correct answer in incorrect options list of dataValue at random position so answer would not be same as only one option every time.
    index= Math.floor(Math.random() * 4)
    dataValue[0].incorrectAnswers.splice(index,0,dataValue[0].correctAnswer);
    // dataValue[0].incorrectAnswers.push(dataValue[0].correctAnswer);
    if((dataValue[0].difficulty)==='easy'){
        easy.push(obj);
    }else if((dataValue[0].difficulty)==='medium'){
        medium.push(obj);
    }else if((dataValue[0].difficulty)==='hard'){
        hard.push(obj);
    }
    listQues.push(obj);
    if(listQues.length===6){
        listQues1=[];
        listQues1.push(easy[0]);
        listQues1.push(easy[1]);
        listQues1.push(medium[0]);
        listQues1.push(medium[1]);
        listQues1.push(hard[0]);
        listQues1.push(hard[1]);
        score1=0;
        score2=0;
        screen2.classList.add('hidden');
        screen3.classList.remove('hidden');
        console.log(listQues1);
        getQues(categories.value);
    }
    console.log(listQues);
})
.catch(function(error){
    if(error.message.includes('HTTP'));
});
}
// _________________________________________________________________________________________________
// screen 3

let clicked=false;
let nextButton = document.getElementById('nextBtn');
let turn = document.getElementById('turn');
let round = document.getElementById('round');
let difficulty = document.getElementById("diff");
let category = document.getElementById("cat");
let questions = document.getElementById("ques");
let options= document.getElementById("options");
let scores = document.getElementById("scores");
let op1 = document.getElementById('op1');
let op2 = document.getElementById('op2');
let op3 = document.getElementById('op3');
let op4 = document.getElementById('op4');

// next button to move to next question after another -

nextButton.addEventListener('click',function(){
    i+=1
    getQues(categories.value);
});

// function for showing the question on screen from listQues1 list -

function getQues(cat){
    clicked=false;
    nextButton.disabled=true;
    op1.style.backgroundColor=null;
    op2.style.backgroundColor=null;
    op3.style.backgroundColor=null;
    op4.style.backgroundColor=null;
    msg.innerText='';
    op1.disabled = false;
    op2.disabled = false;
    op3.disabled = false;
    op4.disabled = false;
    let answer;
    console.log(i);
    if(i<6){
        if(i%2===0){
            currentTurn = player1;
        }else{
            currentTurn = player2;
        }
        round.innerText = roundNo;
        category.innerText = listQues1[i].category;
        difficulty.innerText = listQues1[i].difficulty;
        turn.innerText = currentTurn;
        scores.innerText = `${player1} : ${score1} and ${player2} : ${score2}`;
        questions.innerText = listQues1[i].question;
        op1.innerText = listQues1[i].options[0];
        op2.innerText = listQues1[i].options[1];
        op3.innerText = listQues1[i].options[2];
        op4.innerText = listQues1[i].options[3];
        op1.addEventListener('click',function(){
            console.log(`Value of list1 ${listQues1}`);
            option(i,0,op1);
        });
        op2.addEventListener('click',function(){
            console.log(`Value of list1 ${listQues1}`);
            option(i,1,op2);
        });
        op3.addEventListener('click',function(){
            console.log(`Value of list1 ${listQues1}`);
            option(i,2,op3);
        });
        op4.addEventListener('click',function(){
            console.log(`Value of list1 ${listQues1}`);
            option(i,3,op4);
        });
    }
    else{
        if(cat.length>0){
            screen3.classList.add('hidden');
            screen4.classList.remove('hidden');
        }else{
            nextRound.disabled=true;
            screen3.classList.add('hidden');
            screen4.classList.remove('hidden');
        }
    }
}
// _________________________________________________________________________________________________
// Screen 4

nextRound.addEventListener('click',function(){
    try{
        // code for removing used categories-
        if(catValue==='music'){
            cat1.remove();

        }else if(catValue==='science'){
            cat2.remove();

        }else if(catValue==='General Knowledge'){
            cat6.remove();

        }else if(catValue==='film_and_tv'){
            cat5.remove();

        }else if(catValue==='arts_and_literature'){
            cat3.remove();

        }else if(catValue==='sports_leisure'){
            cat4.remove();

        }
        if(cat.length>0){
             // let categories_del = document.getElementById(`${categories.value}`);
        // categories_del.remove();
        screen4.classList.add('hidden');
        screen2.classList.remove('hidden');
        roundNo+=1;

        }
    }catch(e){
        console.log(e);
    }
});

endGame.addEventListener('click',function(){
    screen4.classList.add('hidden');
    screen5.classList.remove('hidden');
        
    let player_1 = document.getElementById('player_1');
    let score_1 = document.getElementById('score1');
    let player_2 = document.getElementById('player_2');
    let score_2 = document.getElementById('score2');
    let win = document.getElementById('win');

    player_1.innerText = player1;
    score_1.innerText= score1;
    player_2.innerText= player2;
    score_2.innerText= score2;

    if(score1>score2){
        win.innerText = `Winner is ${player1}`;
    }
    else if(score2>score1){
        win.innerText = `Winner is ${player2}`;
    }else{
        win.innerText = `Draw`;
    }
});
// _________________________________________________________________________________________________
//  function for increasing score if answer is correct -

function option(i,j,opt){
    console.log(`Value of list1 ${listQues1}`);
            answer = listQues1[i].options[j];
            op1.disabled = true;
            op2.disabled = true;
            op3.disabled = true;
            op4.disabled = true;
            if(answer===listQues1[i].correctAnswer){
                opt.style.backgroundColor='green';
                msg.innerText = 'Correct answer';
                if(currentTurn===player1){
                    if((listQues1[i].difficulty)==="easy"){
                        if(clicked===false){
                            score1+=10;
                        scores.innerText = `${player1} : ${score1} and ${player2} : ${score2}`;
                        }
                    }else if((listQues1[i].difficulty)==="medium"){
                        if(clicked===false){
                        score1+=15;
                        scores.innerText = `${player1} : ${score1} and ${player2} : ${score2}`;
                        }
                    }else if((listQues1[i].difficulty)==="hard"){
                        if(clicked===false){
                        score1+=20;
                        scores.innerText = `${player1} : ${score1} and ${player2} : ${score2}`;
                        }
                    }
                }else if(currentTurn===player2){
                    if((listQues1[i].difficulty)==="easy"){
                        if(clicked===false){
                        score2+=10;
                        scores.innerText = `${player1} : ${score1} and ${player2} : ${score2}`;
                        }
                    }else if((listQues1[i].difficulty)==="medium"){
                        if(clicked===false){
                        score2+=15;
                        scores.innerText = `${player1} : ${score1} and ${player2} : ${score2}`;
                        }
                    }else if((listQues1[i].difficulty)==="hard"){
                        if(clicked===false){
                        score2+=20;
                        scores.innerText = `${player1} : ${score1} and ${player2} : ${score2}`;
                        }
                    }
                }
            }
            else{
                msg.innerText = 'Incorrect answer';
                opt.style.backgroundColor='red';
            }
// _________________________________________________________________________________________________
// use this below code if you want next button visible after selecting answer for last question 
            nextButton.disabled=false;
// _________________________________________________________________________________________________
//  else use this

            // if(i===5){
            //     nextButton.style.visibility='hidden';
            //     screen3.style.visibility='hidden';
            //     screen4.style.visibility='visible';

            // }else{
            //     nextButton.disabled=false;
            // }
// _________________________________________________________________________________________________
            clicked=true;
}