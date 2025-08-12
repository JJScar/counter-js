let counter = 0

const value = document.querySelector("#value")
const buttons = document.querySelectorAll(".btn")

buttons.forEach(function (buttonUsed) {
    buttonUsed.addEventListener("click", function(event) {
        const btn = event.currentTarget.classList;
        console.log(btn)
        if (btn.contains("decrease")) {
            counter--
        }
        else if (btn.contains("reset")) {
            counter = 0
        }
        else {
            counter++
        }
        value.textContent = counter
    })
})