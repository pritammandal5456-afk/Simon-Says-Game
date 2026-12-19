let gameSeq = [];
let userSeq = [];

let start = false;
let level = 0;
let score = 0;

let h3 = document.querySelector('h3');
let btns = document.querySelectorAll('.box div');

document.addEventListener("keypress", function(){
    if(start == false){
        console.log("game is started");
        start = true;

        levelUp();
    }
});

function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout(() => {
        btn.classList.remove("flash");
    },250);
}

function userFlash(btn){
    btn.classList.add("userflash");
    setTimeout(() => {
        btn.classList.remove("userflash");
    },250);
}

function gameOver(){
    let body = document.querySelector('body');
    body.classList.add("gameover");
    setTimeout(() => {
        body.classList.remove("gameover");
    },150);
}

function levelUp(){
    userSeq = [];
    level++;
    h3.innerText = `level ${level}`;

    let idx = Math.floor(Math.random()*4);
    let btn = btns[idx];
    gameSeq.push(btn.classList[0]);
    console.log(gameSeq);

    gameFlash(btn);
}

function checkAns(idx){
    if(gameSeq[idx] === userSeq[idx]){
        if(gameSeq.length == userSeq.length){
            setTimeout(levelUp, 700);
        }
    }else{
        gameOver();
        reset();
    }
}

function btnPress(){
    userSeq.push(this.classList[0]);
    
    userFlash(this);
    checkAns(userSeq.length-1);
}

for(btn of btns){
    btn.addEventListener("click", btnPress);
}

function reset(){
    h3.innerHTML = `Game Over! your scor was <b>${level}</b> <br> Press any key to start.`;
    h3.style.textAlign = "center";

    if(score < level){
        score = level;
        let p = document.querySelector('p');
        p.innerHTML = `<u>Your highest scor </u>${score}`;
    }

    start = false;
    level = 0;
    gameSeq = [];
}