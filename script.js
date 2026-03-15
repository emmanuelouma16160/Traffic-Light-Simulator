

let red = document.getElementById("red")
let yellow = document.getElementById("yellow")
let green = document.getElementById("green")

let interval = null

function turnOffLights(){

red.classList.remove("active")
yellow.classList.remove("active")
green.classList.remove("active")

}

function startTraffic(){

if(interval) return

let state = 0

interval = setInterval(()=>{

turnOffLights()

if(state === 0){

red.classList.add("active")

}

else if(state === 1){

green.classList.add("active")

}

else if(state === 2){

yellow.classList.add("active")

}

state = (state + 1) % 3

},3000)

}

function stopTraffic(){

clearInterval(interval)
interval = null

}

function resetTraffic(){

stopTraffic()
turnOffLights()

}
