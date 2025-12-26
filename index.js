console.log(view)

view.width = 900
view.height = 70

const ctx = view.getContext("2d")
ctx.font = "50px Arial";

const field = document.getElementById("inputString")
const colorField = document.getElementById("color")

const speedField = document.getElementById("speed")

let string = ""
let x = ""

let running = false

function sendButton() {
    send(field.value)
}

const FPS = 60

function send(inputstring) {
    string = inputstring
    x = view.width
    if (!running) {
        running = true
        setTimeout(frame, 1000/FPS)
    }
}

send("Hello, World!")

function frame() {
    ctx.fillStyle = '#363636ff'
    ctx.fillRect(0,0,view.width,view.height)
    ctx.fillStyle = colorField.value
    ctx.fillText(string, x, 50);
    x -= speedField.value
    if (x < -ctx.measureText(string).width-speedField.value) {
        running = false;
        return;
    }
    setTimeout(frame, 1000/FPS)
}