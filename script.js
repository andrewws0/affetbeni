const messages = [
    "Selam prenses, gece biraz aksilikler yaşandı ama bu sorunu çözmek istiyorum. Dün gecemiz için özür dilerim, beni affeder misin?",
    "Teşekkür ederim güzellik. Bir daha saçma şeyler yapmayacağım. Sana çok değer veriyorum ve bazen ne yapmam gerektiğini bilmeden davranıyorum, ama amacım kötü bir şey değil. Tek isteğim sensin ve seni mutlu etmek. Bunu daha önce de söylemiştim.",
    "Bütün sorunları çözebileceğimizden eminim ve kendimden de çok eminim. Sana kesinlikle çok güveniyorum, senin de bana güvenmen için elimden gelen her şeyi, hatta fazlasını bile yapacağım. Sürekli istemeden yanlışlarım olsa bile bana güvenmeyi deneyecek ve her seferinde şans verecek misin?"
];

let currentIndex = 0;

const overlay = document.getElementById("overlay");
const messageText = document.getElementById("message-text");
const yesBtn = document.getElementById("yes-btn");
const noBtn = document.getElementById("no-btn");
const imageSection = document.getElementById("image-section");
const finalBtn = document.getElementById("final-btn");
const heartSection = document.getElementById("heart-section");
const surpriseImg = document.querySelector(".surprise-img");

function showMessage(index) {
    messageText.textContent = messages[index];
}

yesBtn.addEventListener("click", () => {
    currentIndex++;
    if (currentIndex < messages.length) {
        showMessage(currentIndex);
    } else {
        overlay.classList.add("hidden");
        imageSection.classList.remove("hidden");
        surpriseImg.src = "img/indir.jpeg?" + Date.now();
    }
});

noBtn.addEventListener("click", (e) => {
    e.preventDefault();
});

finalBtn.addEventListener("click", () => {
    imageSection.classList.add("hidden");
    heartSection.classList.remove("hidden");
});

showMessage(currentIndex);
