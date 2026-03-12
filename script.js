const box = document.querySelector("#box")

let x = 100
let y = 100

const step = 20


document.addEventListener("keydown", function(event){

if(event.key === "ArrowUp"){
y -= step
}

if(event.key === "ArrowDown"){
y += step
}

if(event.key === "ArrowLeft"){
x -= step
}

if(event.key === "ArrowRight"){
x += step
}

keepInside()

box.style.left = x + "px"
box.style.top = y + "px"

})


document.addEventListener("click", function(event){

x = event.clientX
y = event.clientY

keepInside()

box.style.left = x + "px"
box.style.top = y + "px"

})


function keepInside(){

const boxWidth = box.offsetWidth
const boxHeight = box.offsetHeight

const maxX = window.innerWidth - boxWidth
const maxY = window.innerHeight - boxHeight

if(x < 0){
x = 0
}

if(y < 0){
y = 0
}

if(x > maxX){
x = maxX
}

if(y > maxY){
y = maxY
}

}