const data = JSON.parse(window.localStorage.getItem("calc")) || []
const isi = $("#isi")
$("button").each(function () {
    $(this).on("click", () => {
        const btn = $(this).text()
        if (btn === "AC") {
            isi.text("0")
        } else if (btn === "DEL") {
            isi.text(isi.text().slice(0, -1))
            if (isi.text().length === 0) {
                isi.text("0")
            }
        } else if (btn === "%") {
            isi.text(Number(isi.text()) / 100)
        }
        else if (btn === "=") {
            isi.text(eval(isi.text()))
        } else if (isi.text() === 0) {
            isi.text(btn)
        } else {
            isi.text(isi.text() + btn)
        }
    })
})