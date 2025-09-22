const player = document.getElementById("player");
const main = document.getElementById("main");
const playerMove = 5;
let floorSpeed = 2;
let floorInterval = 1500;
let isArrowLeftDown = false;
let moveRightInterval = null;
let isArrowRightDown = false;
let moveLeftInterval = null;
let walkInterval = null;
let isJumping = false;
let jumpHeight = 0;
let jumpInterval = null;
const gravity = 3;
let isStand = true;
let isGameOver = false;
let hurtCount = 0;

// 新增變數
let life = 5;
let score = 0;
let level = 1;
let currentPlayerBottom = 0; // jump的起始位置
let disappearTime = 1000; // fake消失的時間

document.addEventListener("keydown", function(event){
    // clearInterval(walkInterval);
    // walkInterval = null;
    if(!isGameOver){
        if(event.key === "ArrowLeft" && !isArrowLeftDown){
            isArrowLeftDown = true;
            moveLeftInterval = setInterval(() => {
                movePlayer("left");
            }, 1);
            clearInterval(walkInterval);
            walkInterval = setInterval(() => {
                playerWalk();
            }, 100);
        }
        else if(event.key === "ArrowRight" && !isArrowRightDown){
            isArrowRightDown = true;
            moveRightInterval = setInterval(() => {
                movePlayer("right");
            }, 1);
            clearInterval(walkInterval);
            walkInterval = setInterval(() => {
                playerWalk();
            }, 100);
        }
        else if (event.key === " " && !isJumping && isStand){
            jumpHeight = 0;
            isStand = false;
            isJumping = true;
            player.src = "pic/red_jump.png";
            currentPlayerBottom = parseInt(getComputedStyle(player).bottom);
            jumpInterval = setInterval(() => {
                movePlayer("up");
            }, 10);
        }
    }
});

document.addEventListener("keyup", function(event){
    if(!isGameOver){
        clearInterval(walkInterval);
        walkInterval = null;
        if(event.key === "ArrowLeft"){
            clearInterval(moveLeftInterval);
            moveLeftInterval = null;
            isArrowLeftDown = false;
            player.src = "pic/red_stand.png";
        }
        else if(event.key === "ArrowRight"){
            clearInterval(moveRightInterval);
            moveRightInterval = null;
            isArrowRightDown = false;
            player.src = "pic/red_stand.png";
        }
    }
});

function playerWalk(){
    if(!isGameOver){
        if(player.src.endsWith("pic/red_stand.png")){
            player.src = "pic/red_left.png";
        }
        else if(player.src.endsWith("pic/red_left.png")){
            player.src = "pic/red_right.png";
        }
        else if(player.src.endsWith("pic/red_right.png")){
            player.src = "pic/red_left.png";
        }
    }
}

function movePlayer(direction){
    const playerPosition = player.offsetLeft;
    const gameWidth = main.clientWidth;
    const playerWidth = player.clientWidth;
    
    if(!isGameOver){
        if(direction === "left"){
            player.style.left = playerPosition - playerMove + "px";
            if((playerPosition - playerMove) < (playerWidth / 2)){
                player.style.left = playerWidth / 2 + "px";
            }
            //alert(playerPosition+", "+playerMove+", "+player.style.left);
        }
        else if(direction === "right"){
            player.style.left = playerPosition + playerMove + "px";
            if((playerPosition + playerMove) > (gameWidth - playerWidth / 2)){
                player.style.left = gameWidth - playerWidth / 2 + "px";
            }
            //alert(playerPosition+", "+playerMove+", "+player.style.left);
        }
        else if(direction === "up"){
            if(jumpHeight >= 150){
                // 跳躍到150px後停止
                //isJumping = false;
                player.src = "pic/red_stand.png";
                clearInterval(jumpInterval);
                let fallInterval = setInterval(() => {
                    if(jumpHeight <= 0 || isStand){
                        // 回到原始位置
                        clearInterval(fallInterval);
                        isJumping = false;
                    }
                    else{
                        jumpHeight -= 5;
                        player.style.bottom = currentPlayerBottom + jumpHeight + "px"; // 調整角色底部位置
                    }
                }, 20);
            }
            else{
                jumpHeight += 5;
                player.style.bottom = currentPlayerBottom + jumpHeight + "px"; // 調整角色底部位置
            }
        }
    }
}

function createFirstFloor(){
    const floor = document.createElement("img");
    let flag = true; // only one floor could hold the flag

    
    floor.classList.add("normal", "floor");
    floor.src = "pic/normal.png";
    floor.style.left = parseInt(getComputedStyle(player).left) - 50 + "px";
    floor.style.bottom = 0;
    main.appendChild(floor);

    const moveFloorInterval = setInterval(() => {
        if(!isGameOver){
            const currentBottom = parseInt(getComputedStyle(floor).bottom);
            floor.style.bottom = currentBottom + floorSpeed + "px";

            if (currentBottom > (main.clientHeight - parseInt(getComputedStyle(floor).height))) {
                floor.remove();
                clearInterval(moveFloorInterval);
            }

            const playerBottom = parseInt(getComputedStyle(player).bottom);
            const playerLeft = parseInt(getComputedStyle(player).left);
            const floorLeft = parseInt(getComputedStyle(floor).left);
            const floorWidth = parseInt(getComputedStyle(floor).width);

            if(flag || !isStand) { // add a if statement for accessing the critical section
                if (
                    (currentBottom + 17) <= playerBottom + 2 &&
                    currentBottom + 17 + floorSpeed >= playerBottom - 2 &&
                    playerBottom <= main.clientHeight - player.clientHeight &&
                    playerLeft > floorLeft && // delete  "+ player.clientWidth" (不確定為啥)
                    playerLeft < floorLeft + floorWidth
                ){
                    player.style.bottom = currentBottom + 17 + floorSpeed + "px";
                    isStand = true;
                    flag = true;
                    //isJumping = false;
                    // alert("fB+fH: "+(currentBottom+floorHeight)+", pB: "+playerBottom+", fS: "+floorSpeed);
                }
                else{
                    isStand = false; 
                    flag = false;
                }
            }
        }
    }, 16);
    
}

function createFloor(){
    const floor = document.createElement("img");
    const randomNumber = Math.random();
    let randomClass;
    let src;
    let count = 0;

    let flag = false; // only one floor could hold the flag

    if(hurtCount < 2){
        if(randomNumber < 0.5){
            randomClass = "normal";
            src = "pic/normal.png";
        }
        else if(randomNumber < 0.75){
            randomClass = "fake";
            src = "pic/fake.png";
        }
        else{
            randomClass = "hurt";
            src = "pic/hurt.png";
            hurtCount += 1;
        }
    }
    else{
        hurtCount = 0;
        if(randomNumber < 0.5){
            randomClass = "normal";
            src = "pic/normal.png";
        }
        else{
            randomClass = "fake";
            src = "pic/fake.png";
        }
    }

    floor.classList.add(randomClass, "floor");
    floor.src = src;
    const floorX = Math.floor(Math.random() * (main.clientWidth - 100));
    floor.style.left = floorX + "px";
    floor.style.bottom = 0;
    main.appendChild(floor);

    const moveFloorInterval = setInterval(() => {
        if(!isGameOver){
            const currentBottom = parseInt(getComputedStyle(floor).bottom);
            floor.style.bottom = currentBottom + floorSpeed + "px";

            if (currentBottom > (main.clientHeight - parseInt(getComputedStyle(floor).height))) {
                floor.remove();
                clearInterval(moveFloorInterval);
            }

            const playerBottom = parseInt(getComputedStyle(player).bottom);
            const playerLeft = parseInt(getComputedStyle(player).left);
            const floorLeft = parseInt(getComputedStyle(floor).left);
            const floorWidth = parseInt(getComputedStyle(floor).width);
            
            if (flag || !isStand) { // add a if statement for accessing the critical section
                if (
                    (currentBottom + 17) <= playerBottom + 2 &&
                    currentBottom + 17 + floorSpeed >= playerBottom - 2 &&
                    playerBottom <= main.clientHeight - player.clientHeight &&
                    playerLeft > floorLeft && // delete  "+ player.clientWidth" (不確定為啥)
                    playerLeft < floorLeft + floorWidth
                ){
                    player.style.bottom = currentBottom + 17 + floorSpeed + "px";

                    // Jeffery
                    if (flag == false) { // 第一次踩到
                        if ((randomClass === "normal" || randomClass === "fake") && count == 0) { // 第一次踩到加分
                            score ++;
                            count ++;
                            if (score % 10 == 0) { // 增加難度
                                floorInterval -= 400;
                                floorSpeed += 1;
                                level ++;
                                disappearTime -= 150;
                            }
                            updateScore();
                            updateLevel();
                        }
                        else if (randomClass === "hurt") { // 扣血
                            life --;
                            if (life == 0) {
                                isGameOver = true;
                                player.src = "pic/red_die.png";
                                isStand = false;
                            }
                            updateLife();
                        }
                    }

                    if (!isGameOver) // Jeffery
                        isStand = true;
                    flag = true;
                    //isJumping = false;

                    if(randomClass === "fake"){
                        setTimeout(() => {
                            if(flag){
                                isStand = false; 
                                flag = false;
                            }
                            floor.remove();
                            clearInterval(moveFloorInterval);
                        }, disappearTime);
                    }
                }
                else{ 
                    isStand = false; 
                    flag = false;
                }
            }
        }
        
        
    }, 16);
}

function checkGameOver(){
    const playerBottom = parseInt(getComputedStyle(player).bottom);

    if(playerBottom <= 0 || (playerBottom + player.clientHeight) >= main.clientHeight - 2){
        isGameOver = true;
        player.src = "pic/red_die.png";
        isStand = false;
        // alert(playerBottom + ", " + player.clientHeight + ", " +main.clientHeight);
    }
}

function gameLoop(){
    setInterval(checkGameOver, 10);
    if(!isGameOver){
        createFloor();
        setTimeout(gameLoop, floorInterval);
    }
}

function applyGravity(){
    setInterval(() => {
        if (!isJumping && parseInt(getComputedStyle(player).bottom) > 0 && !isStand) {
            player.style.bottom = parseInt(getComputedStyle(player).bottom) - gravity + "px";
        }
    }, 16);
}

// Jeffery
function updateLife() {
    // 将 life 的值更新到页面上
    const lifeElement = document.getElementById("life-count");
    if (lifeElement) {
        lifeElement.textContent = life.toString();
    }
}

function updateScore() {
    // 将 Score 的值更新到页面上
    const scoreElement = document.getElementById("score-count");
    if (scoreElement) {
        scoreElement.textContent = score.toString();
        document.getElementById("getScore").value = score.toString();
    }
}

function updateLevel() {
    // 将 Level 的值更新到页面上
    const levelElement = document.getElementById("level-count");
    if (levelElement) {
        levelElement.textContent = level.toString();
    }
}

applyGravity();
createFirstFloor();
setTimeout(gameLoop, floorInterval);
