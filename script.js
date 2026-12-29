const data = JSON.parse(window.localStorage.getItem("calc")) || []
const isi = document.getElementById("isi")
const button = document.querySelectorAll("button")

button.forEach((btn) => {
    btn.addEventListener("click", () => {
        if (btn.textContent === "AC") {
            isi.textContent = ""
        } else if (btn.textContent === "DEL") {
            isi.textContent = isi.textContent.slice(0, -1)
            if (isi.textContent.length === 0) {
                isi.textContent = ""
            }
        } else if (btn.textContent === "%") {
            isi.textContent = Number(isi.textContent) / 100
        }
        else if (btn.textContent === "=") {
            isi.textContent = eval(isi.textContent)
        } else if (isi.textContent === 0) {
            isi.textContent = btn.textContent
        } else {
            isi.textContent += btn.textContent
        }
    })
})