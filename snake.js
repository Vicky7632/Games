const gameBorad=document.querySelector(".playground");
const scoreElement=document.querySelector(".score");
const highScoreElement=document.querySelector(".high-score");
const control=document.querySelectorAll(".controls i");

let foodX;
let foodY;
let gameOver=false;
let snakeBody=[];
let snakeX=5,snakeY=10;
let velocityX=0;
let velocityY=0;
let score=0;
let highScore=localStorage.getItem("high-score") || 0;
 highScoreElement.innerText=`High Score:${highScore}`;
let setIntervelId;
const randomFoodPosition=()=>{
    foodX=Math.floor(Math.random()*30)+1;
    foodY=Math.floor(Math.random()*30)+1;
    // snakeX=Math.floor(Math.random()*30)+1;
    // snakeY=Math.floor(Math.random()*30)+1;
}
const sankeMove=()=>{

}
const handleGameOver=()=>{
    clearInterval(setIntervelId);
    alert("Game Over! Press ok to replay");
    location.reload();
}
const changeDirection=(e)=>{
  if(e.key==="ArrowUp" && velocityY!=1){
   velocityX=0;
   velocityY=-1;
  }
  else if(e.key==="ArrowDown" && velocityY!=-1){
   velocityX=0;
   velocityY=1;
  }
  else if(e.key==="ArrowLeft" && velocityX!=1){
   velocityX=-1;
   velocityY=0;
  }
  else if(e.key==="ArrowRight" && velocityX!=-1){
   velocityX=1;
   velocityY=0;
  }

}
control.forEach(key=>{
    key.addEventListener('click',()=>changeDirection({key:key.dataset.key}));
});
const initGame=()=>{
    if(gameOver) return handleGameOver();
let htmlMarkup=`<div class="food" style="grid-area:${foodY} /${foodX}"></div>`;
if(snakeX===foodX && snakeY===foodY){
    randomFoodPosition();
    snakeBody.push([foodX,foodY]);
    // console.log(snakeBody);
    score++;
    highScore=score>=highScore ? score:highScore;
    localStorage.setItem("high-score",highScore)
    scoreElement.innerText=`Score:${score}` ;
    highScoreElement.innerText=`High Score:${highScore}`;
}
for(let i=snakeBody.length-1;i>0;i--){
    snakeBody[i]=snakeBody[i-1];
}
snakeBody[0]=[snakeX,snakeY];
snakeX+=velocityX;
snakeY+=velocityY;
for(let i=0;i<snakeBody.length;i++){
    htmlMarkup+=`<div class="snake" style="grid-area:${snakeBody[i][1]} /${snakeBody[i][0]}"></div>`;
    // when head meet body game over
    if(i!==0 && snakeBody[0][1]===snakeBody[i][1] &&snakeBody[0][0]===snakeBody[i][0]){
        gameOver=true;
    }
}
if(snakeX<=0 || snakeX>30 || snakeY<=0 || snakeY>30) {
     gameOver=true;
}

   

// htmlMarkup+=`<div class="snake" style="grid-area:${snakeY} /${snakeX}"></div>`
gameBorad.innerHTML=htmlMarkup;
// gameBorad.innerHTML=snake;
}

randomFoodPosition();
setIntervelId=setInterval(initGame,125);
document.addEventListener("keydown",changeDirection);