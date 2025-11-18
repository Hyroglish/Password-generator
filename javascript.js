let button = document.getElementById("random-password-generator")
let password_p1 = document.getElementById("p1")
let password_p2 = document.getElementById("p2")
let characters = []

for (let i = 33; i < 127; i++) {
        characters.push(String.fromCharCode(i))
}
function generate() {
    password_p1.textContent = ""
    password_p2.textContent = ""
    for (let i = 0; i < 15; i++) {
        password_p1.textContent += characters[Math.floor(Math.random() * characters.length)]
        password_p2.textContent += characters[Math.floor(Math.random() * characters.length)]
    }
}