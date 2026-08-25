// =========================
// OPEN SURPRISE
// =========================

function openSurprise() {

    const opening = document.getElementById("opening");

    opening.classList.add("hide");

    createHearts();

}


// =========================
// SCROLL TO MESSAGE
// =========================

function scrollToMessage() {

    document.getElementById("message").scrollIntoView({
        behavior: "smooth"
    });

}


// =========================
// OPEN FINAL GIFT
// =========================

function openGift() {

    const finalMessage =
        document.getElementById("final-message");

    finalMessage.classList.add("show");

    createConfetti();

}


// =========================
// FLOATING HEARTS
// =========================

function createHearts() {

    setInterval(() => {

        const heart = document.createElement("div");

        heart.className = "heart";

        heart.innerHTML =
            ["💗", "💕", "💖", "💘", "🤍", "✨"]
            [Math.floor(Math.random() * 6)];

        heart.style.left =
            Math.random() * 100 + "vw";

        heart.style.fontSize =
            15 + Math.random() * 25 + "px";

        document.body.appendChild(heart);

        setTimeout(() => {

            heart.remove();

        }, 6000);

    }, 800);

}


// =========================
// CONFETTI
// =========================

function createConfetti() {

    const emojis = [
        "🎉",
        "🎊",
        "✨",
        "💗",
        "🎂",
        "🥳",
        "💕"
    ];

    for (let i = 0; i < 50; i++) {

        const confetti =
            document.createElement("div");

        confetti.style.position = "fixed";

        confetti.style.left =
            Math.random() * 100 + "vw";

        confetti.style.top =
            Math.random() * 100 + "vh";

        confetti.style.fontSize =
            15 + Math.random() * 25 + "px";

        confetti.style.zIndex = "99999";

        confetti.innerHTML =
            emojis[
                Math.floor(Math.random() * emojis.length)
            ];

        document.body.appendChild(confetti);

        confetti.animate(
            [
                {
                    transform: "translateY(0) rotate(0deg)",
                    opacity: 1
                },
                {
                    transform:
                        `translateY(${300 + Math.random() * 500}px)
                         rotate(${Math.random() * 720}deg)`,
                    opacity: 0
                }
            ],
            {
                duration: 2000 + Math.random() * 2000,
                easing: "ease-out"
            }
        );

        setTimeout(() => {

            confetti.remove();

        }, 5000);

    }

}