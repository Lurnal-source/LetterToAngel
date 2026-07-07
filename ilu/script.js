const home = document.getElementById("home");
const letterPage = document.getElementById("letterPage");

const openBtn = document.getElementById("openBtn");
const closeBtn = document.getElementById("closeBtn");
const envelope = document.getElementById("envelope");

// Mở thư
function openLetter() {

    document.querySelector(".overlay").style.backdropFilter = "blur(6px)";
    home.classList.add("hide");

    setTimeout(() => {

        letterPage.classList.add("show");
        document.querySelector(".paper").classList.remove("hidden-paper");

    }, 400);

}

// Đóng thư
function closeLetter() {

    document.querySelector(".overlay").style.backdropFilter = "blur(2px)";
    letterPage.classList.remove("show");
    document.querySelector(".paper").classList.add("hidden-paper");

    setTimeout(() => {

        home.classList.remove("hide");

    }, 400);

}

openBtn.addEventListener("click", openLetter);

envelope.addEventListener("click", openLetter);

closeBtn.addEventListener("click", closeLetter);