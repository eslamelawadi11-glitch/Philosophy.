let upbutton = document.getElementById("up")

window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        upbutton.style.opacity = "1"
    } else {
        upbutton.style.opacity = "0"
    }
})

upbutton.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" })
})