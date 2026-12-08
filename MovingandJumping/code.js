let notCanvas = document.getElementById("notCanvas").getContext("2d")
let x = 0
let y = 190
let dx = 10
let dy = 10
let isRight = false
let isLeft = false
let currentJumps = 0

document.addEventListener("keydown", onkeydown)
document.addEventListener("keyup", onkeyup)
setInterval(drawFrame, 50)

function onkeydown(event_object){
    if(event_object.key === "d"){isRight = true} 
    else if(event_object.key === "a"){isLeft = true}
}
function onkeyup(event_object){
    if(event_object.key === "d"){isRight = false} 
    else if(event_object.key === "a"){isLeft = false}
    else if(event_object.key === "w"){if(currentJumps <= 1){dy = -25; currentJumps += 1}}
}

function drawPlayer(){
    //draw the player
    notCanvas.fillStyle = "red"
    notCanvas.fillRect(x, y, 20, 20)
}

function drawBackground(){
    //draw the background
    notCanvas.fillStyle = "Black"
    notCanvas.fillRect(0,0,400,400)
}



 function drawFrame(){
    //defining gravity and jump ie Y movement
    y += dy
    dy += 5
    if(y > 380){y=380; currentJumps = 0}
    if(y < 0){y = 0}
    if(dy > 15){dy = 15}

    //defining x movement
    if(isRight) ( x += dx)
    if(isLeft) { x -= dx}

    //defining the warp between sides
    if(x > 390){x = -10}
    if(x < -10){x = 390}

    drawBackground()
    drawPlayer()
 }