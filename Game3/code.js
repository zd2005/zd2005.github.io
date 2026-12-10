let notCanvas = document.getElementById("notCanvas").getContext("2d")
let x = 20
let y = 20
let d = 5
let deathSwitch = false
let blowUpSpeed = 0
let walls = [] //spooky array
let bullets = []
let deltaBullet = 0
let bulletSpeed = 10
let w1, w2, w3, w4
let b1, b2, b3, b4
let isRight = false; let isLeft = false; let isUp = false; let isDown = false
let speedUp = false; let speedDown = false
let time = 0
let hour = 0, minute = 0, second = 0

let deathCounter = 0

document.addEventListener("keydown", onkeydown)
document.addEventListener("keyup", onkeyup)
let interval = setInterval(drawFrame, 50)
startUp()

function onkeydown(event_object){
    if(event_object.key === "d"){isRight = true} 
    else if(event_object.key === "a"){isLeft = true}
    else if(event_object.key === "w"){isUp = true} 
    else if(event_object.key === "s"){isDown = true}
}
function onkeyup(event_object){
    if(event_object.key === "d"){isRight = false} 
    else if(event_object.key === "a"){isLeft = false}
    else if(event_object.key === "w"){isUp = false} 
    else if(event_object.key === "s"){isDown = false}
}

function startUp(){
    //notCanvas.fillRect(x, y, w, h) for reference

    //four main walls
    walls.push(-10,0,15,400)
    walls.push(395,0,15,400)
    walls.push(0,-10,400,15)
    walls.push(0,395,400,15)
    //first Obstical course
    walls.push(0, 50, 325, 10)
    walls.push(50, 0, 5, 30)
    walls.push(100, 20, 5, 30)
    walls.push(150, 0, 5, 30)
    walls.push(200, 20, 5, 30)
    walls.push(250, 0, 5, 30)
    walls.push(300, 20, 5, 30)
    //two long walls down the sides
    walls.push(325, 50, 5, 300)
    walls.push(75, 100, 5, 300)

    //sadistic spikes cause I beat the game too fast
    //top
    walls.push(250, 60, 5, 65)
    walls.push(150, 60, 5, 65)
    //bottom
    walls.push(250, 335, 5, 75)
    walls.push(150, 335, 5, 75)
    //left
    walls.push(75, 150, 30, 5)
    walls.push(75, 300, 30, 5)
    //right
    walls.push(295, 150, 30, 5)
    walls.push(295, 300, 30, 5)



    bullets.push(90, 60, 10, 10)
    bullets.push(140, 60, 10, 10)
    bullets.push(190, 60, 10, 10)
    bullets.push(240, 60, 10, 10)
    bullets.push(290, 60, 10, 10)

    bullets.push(115, 385, 10, 10)
    bullets.push(165, 385, 10, 10)
    bullets.push(215, 385, 10, 10)
    bullets.push(265, 385, 10, 10)

    bullets.push(320, 125, 10, 10)
    bullets.push(320, 175, 10, 10)
    bullets.push(320, 225, 10, 10)
    bullets.push(320, 275, 10, 10)
    bullets.push(320, 325, 10, 10)

    bullets.push(75, 150, 10, 10)
    bullets.push(75, 200, 10, 10)
    bullets.push(75, 250, 10, 10)
    bullets.push(75, 300, 10, 10)
}

function drawPlayer(){
    //draw the player
    notCanvas.fillStyle = "red"
    notCanvas.fillRect(x, y, 10, 10)
}

function updatePlayer(){
    //defining movement
    if(isRight) ( x += d)
    if(isLeft) { x -= d}
    if(isDown){y+=d}
    if(isUp){y-=d}
    if(d<5){d=5}
    if(d>30){d=30}
}

function blowUpPlayer(){
    d = 0
    let totalPoints = 10
    notCanvas.fillStyle = "orange"
    for(i = 0; i < totalPoints; i++){
        ex = x-blowUpSpeed*Math.cos(i/totalPoints*2*Math.PI)
        ey = y-blowUpSpeed*Math.sin(i/totalPoints*2*Math.PI)
        notCanvas.fillRect(ex-5, ey-5, 5, 5)
    }
}
function resetPlayer(){
    x = 20
    y = 20
    deathCounter++
    deathSwitch = false
    blowUpSpeed = 0
}


function drawObsitcals(){
    notCanvas.fillStyle = "blue"

    //drawing walls and determining collision
    let loopNum = 0
    for(i = 0; i < walls.length; i++){
        //variables used so I don't have to declare an object
        w1 = w2
        w2 = w3
        w3 = w4
        w4 = walls[i]
        loopNum++
        if(loopNum == 4){
            notCanvas.fillRect(w1, w2, w3, w4)
            //spooky collision detections
            if(x + 5 >= w1 && x + 5 <= w1 + w3 && y + 5 >= w2 && y + 5 <= w2 + w4){deathSwitch = true}
            //clearing variables
            w1 = 0; w2 = 0; w3 = 0; w4 = 0; loopNum = 0
        }
    }

    for(i = 0; i < bullets.length; i++){
    //variables used so I don't have to declare an object
        b1 = b2
        b2 = b3
        b3 = b4
        b4 = bullets[i]
        loopNum++
        if(loopNum == 4){
            if(b2 == 60){
                b2 += deltaBullet
                notCanvas.fillRect(b1, b2, b3, b4)
                //collision detection
                if(x + 5 >= b1 && x + 5 <= b1 + b3 && y + 5 >= b2 && y + 5 <= b2 + b4){deathSwitch = true}
                //changing bullet direction
                if(b2 >= 385){bulletSpeed = -bulletSpeed}
                if(b2 <= 60){bulletSpeed = -bulletSpeed}
                //clearing variables
                b1 = 0; b2 = 0; b3 = 0; b4 = 0; loopNum = 0
                //it is almsot exactly the same amongst the 4 if statements
            }
            else if(b2 == 385){
                b2 -= deltaBullet
                notCanvas.fillRect(b1, b2, b3, b4)
                if(x + 5 >= b1 && x + 5 <= b1 + b3 && y + 5 >= b2 && y + 5 <= b2 + b4){deathSwitch = true}
                if(b2 >= 385){bulletSpeed = -bulletSpeed}
                if(b2 <= 60){bulletSpeed = -bulletSpeed}
                b1 = 0; b2 = 0; b3 = 0; b4 = 0; loopNum = 0
            }
            else if(b1 == 320){
                b1 -= deltaBullet/1.37
                notCanvas.fillRect(b1, b2, b3, b4)
                if(x + 5 >= b1 && x + 5 <= b1 + b3 && y + 5 >= b2 && y + 5 <= b2 + b4){deathSwitch = true}
                if(b2 >= 385){bulletSpeed = -bulletSpeed}
                if(b2 <= 60){bulletSpeed = -bulletSpeed}
                b1 = 0; b2 = 0; b3 = 0; b4 = 0; loopNum = 0
            }
            else if(b1 == 75){
                b1 += deltaBullet/1.37
                notCanvas.fillRect(b1, b2, b3, b4)
                if(x + 5 >= b1 && x + 5 <= b1 + b3 && y + 5 >= b2 && y + 5 <= b2 + b4){deathSwitch = true}
                if(b2 >= 385){bulletSpeed = -bulletSpeed}
                if(b2 <= 60){bulletSpeed = -bulletSpeed}
                b1 = 0; b2 = 0; b3 = 0; b4 = 0; loopNum = 0
            }
            
        }
    }
}

function drawBackground(){
    //draw the background
    notCanvas.fillStyle = "Black"
    notCanvas.fillRect(0,0,400,400)
}

function drawGoal(){
    //draws the Goal
    notCanvas.fillStyle = "gold"
    notCanvas.fillRect(15,375,10,10)
    //collision detection with the added stopping of SetInterval when the goal has been reached
    if(x > 0 && x < 25 && y > 360 && y < 395){notCanvas.font = "50px Arial"; notCanvas.fillText("Goal!", 150, 200); clearInterval(interval)}
}

 function drawFrame(){
    //some updates are here, but this mostly just redraws everything every frame
    deltaBullet += bulletSpeed
    updatePlayer()
    drawBackground()
    drawObsitcals()
    if(deathSwitch == false){drawPlayer()}
    else if(deathSwitch == true){
        blowUpPlayer()
        blowUpSpeed += 5
        if(blowUpSpeed == 30){resetPlayer()}
    }
    drawGoal()
    //counters everybodys favorite
    document.getElementById("Death Counter").innerHTML = "Death Counter " + (deathCounter)
    document.getElementById("timer").innerHTML = "Timer! " + hour + ":" + minute + ":" + second + ":" + time
    time+=5
    if(time >= 100){second++; time = 0}
    if(second >= 60){minute++; second = 0}
    if(minute >= 60){hour++; minute = 0}
 }