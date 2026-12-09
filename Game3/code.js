let notCanvas = document.getElementById("notCanvas").getContext("2d")
let x = 0
let y = 0
let d = 10
let walls = [] //spooky array
let circleSpeed = 2
let w1, w2, w3, w4
let c1, c2, c3, c4
let isRight = false; let isLeft = false; let isUp = false; let isDown = false
let speedUp = false; let speedDown = false

document.addEventListener("keydown", onkeydown)
document.addEventListener("keyup", onkeyup)
setInterval(drawFrame, 50)
startUp()

function onkeydown(event_object){
    if(event_object.key === "d"){isRight = true} 
    else if(event_object.key === "a"){isLeft = true}
    else if(event_object.key === "w"){isUp = true} 
    else if(event_object.key === "s"){isDown = true}
    else if(event_object.key === "ArrowUp"){speedUp = true}
    else if(event_object.key === "ArrowDown"){speedDown = true}
}
function onkeyup(event_object){
    if(event_object.key === "d"){isRight = false} 
    else if(event_object.key === "a"){isLeft = false}
    else if(event_object.key === "w"){isUp = false} 
    else if(event_object.key === "s"){isDown = false}
    else if(event_object.key === "ArrowUp"){speedUp = false}
    else if(event_object.key === "ArrowDown"){speedDown = false}
}

function startUp(){
    //notCanvas.fillRect(x, y, w, h) for reference

    //four main walls
    walls.push(-10,0,15,400)
    walls.push(395,0,15,400)
    walls.push(0,-10,400,15)
    walls.push(0,395,400,15)
    //first Obstical course
    // walls.push(0, 50, 325, 10)
    walls.push(50, 0, 5, 30)
    walls.push(100, 20, 5, 30)
    walls.push(150, 0, 5, 30)
    walls.push(200, 20, 5, 30)
    walls.push(250, 0, 5, 30)
    walls.push(300, 20, 5, 30)
    //two long walls down the sides
    walls.push(325, 50, 5, 300)
    walls.push(75, 100, 5, 300)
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
    if(speedUp){d++}
    if(speedDown){d--}
    if(d<5){d=5}
    if(d>30){d=30}

    //defining the warp between sides
    // if(x > 390){x = -10}
    // if(x < -10){x = 390}
    // if(y > 390){y = -10}
    // if(y < -10){y = 390}

}

function resetPlayer(){
    notCanvas.restore()
    x = 20
    y = 20
}

function drawObsitcals(){
    notCanvas.fillStyle = "blue"

    //drawing walls and determining collision
    let loopNum = 0
    for(i = 0; i < walls.length; i++){
        //temp variables used so I don't have to declair an object
        w1 = w2
        w2 = w3
        w3 = w4
        w4 = walls[i]
        loopNum++
        if(loopNum == 4){
            notCanvas.fillRect(w1, w2, w3, w4)
            if(x + 5 >= w1 && x + 5 <= w1 + w3 && y + 5 >= w2 && y + 5 <= w2 + w4){x = 20; y = 20}
            w1 = 0; w2 = 0; w3 = 0; w4 = 0; loopNum = 0
        }
    }
    //drawing the circly spinny thing
    notCanvas.translate(200, 225)
    notCanvas.rotate(circleSpeed * Math.PI / 180)

    notCanvas.fillRect(-125, 0, 250, 10)
    if(x + 5 - 200 >= -125 && x + 5 -200 <= -125 + 250 && y + 5 - 225 >= 0 && y + 5 - 225 <= 0 + 10){x=20;y=20}
    
    notCanvas.fillRect(0, -125, 10, 250)
    if(x + 5 - 200 >= 0 && x + 5 -200 <= 0 + 10 && y + 5 - 225 >= -125 && y + 5 - 225 <= -125 + 250){x=20;y=20}
}

function drawBackground(){
    //draw the background
    notCanvas.fillStyle = "Black"
    notCanvas.fillRect(0,0,400,400)
}

function drawGoal(){
    notCanvas.fillStyle = "gold"
    notCanvas.fillRect(15,375,10,10)
    if(x > 0 && x < 25 && y > 360 && y < 395){document.getElementById("testing").innerHTML = "Goal"}
    else{document.getElementById("testing").innerHTML = ""}
}

 function drawFrame(){
    circleSpeed+=5
    if(circleSpeed >= 360){circleSpeed = 0}
    updatePlayer()
    drawBackground()
    notCanvas.save()
    drawObsitcals()
    notCanvas.restore()
    drawPlayer()
    drawGoal()
 }