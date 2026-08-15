// ======================================
// SPECIAL SURPRISE WEBSITE
// ======================================


// ===============================
// CREATE BACKGROUND PARTICLES
// ===============================

const particleContainer = document.getElementById("particles");

for (let i = 0; i < 90; i++) {

    const particle = document.createElement("span");

    particle.classList.add("particle");

    particle.style.left =
        Math.random() * 100 + "%";

    particle.style.top =
        Math.random() * 100 + "%";

    particle.style.animationDuration =
        (5 + Math.random() * 10) + "s";

    particle.style.animationDelay =
        Math.random() * 8 + "s";

    particle.style.opacity =
        Math.random() * .7;

    particleContainer.appendChild(particle);
}


// ===============================
// SCREEN SWITCH
// ===============================

function switchScreen(current, next) {

    document.getElementById(current)
        .classList.remove("active");

    setTimeout(() => {

        document.getElementById(next)
            .classList.add("active");

    }, 150);
}


// ===============================
// START EXPERIENCE
// ===============================

function startExperience() {

    switchScreen(
        "startScreen",
        "welcomeScreen"
    );

    setTimeout(() => {

        typeWelcomeMessage();

    }, 900);
}


// ===============================
// TYPEWRITER
// ===============================

function typeWelcomeMessage() {

    const text =
        "Kuch log zindagi mein sirf aate nahi... " +
        "balkay apni ek khoobsurat jagah bana lete hain. " +
        "Ye chota sa surprise bas tumhare liye hai. ❤️";

    const element =
        document.getElementById("welcomeText");

    element.textContent = "";

    let index = 0;

    const typing = setInterval(() => {

        element.textContent += text[index];

        index++;

        if (index >= text.length) {

            clearInterval(typing);

        }

    }, 35);
}


// ===============================
// SHOW GIFTS
// ===============================

function showGifts() {

    switchScreen(
        "welcomeScreen",
        "giftsScreen"
    );

}


// ===============================
// GIFT DATA
// ===============================

const gifts = {

    flowers: {

        icon: "🌹",

        label: "A LITTLE BOUQUET",

        title: "For You",

        text:
            "Jaise phoolon ki khushboo bina kuch kahe " +
            "dil tak pohanch jaati hai, waise hi tumhari " +
            "ek smile poora din khoobsurat bana sakti hai. 🌹"

    },


    wishes: {

        icon: "💌",

        label: "FROM THE HEART",

        title: "My Wishes",

        text:
            "Meri dua hai ke tumhari zindagi mein " +
            "khushiyan kabhi kam na hon, tumhari smile " +
            "hamesha isi tarah roshan rahe aur har " +
            "achha pal tumhare naam ho. ❤️"

    },


    poetry: {

        icon: "📜",

        label: "A FEW WORDS",

        title: "For Someone Special",

        text:
            "Kuch alfaaz kehne se pehle hi samajh aa jaate hain,\n" +
            "Kuch rishte naam se nahi, ehsaas se pehchaane jaate hain.\n" +
            "Tum unhi khoobsurat ehsaason mein se ek ho. ✨"

    },


    special: {

        icon: "🎁",

        label: "JUST FOR YOU",

        title: "Something Special",

        text:
            "Gift chota sa hai, lekin iske peeche feelings " +
            "bohat badi hain. Bas itna yaad rakhna... " +
            "tum special ho, aur hamesha rahogi. 💖"

    }

};


// ===============================
// OPEN GIFT
// ===============================

function openGift(type) {

    const gift = gifts[type];

    document.getElementById("modalIcon")
        .textContent = gift.icon;

    document.getElementById("modalLabel")
        .textContent = gift.label;

    document.getElementById("modalTitle")
        .textContent = gift.title;

    document.getElementById("modalText")
        .textContent = gift.text;

    document.getElementById("giftModal")
        .classList.add("show");

}


// ===============================
// CLOSE GIFT
// ===============================

function closeGift() {

    document.getElementById("giftModal")
        .classList.remove("show");

}


// Close modal outside click

document.getElementById("giftModal")
    .addEventListener("click", function (e) {

        if (e.target === this) {

            closeGift();

        }

    });


// Escape key

document.addEventListener("keydown", function (e) {

    if (e.key === "Escape") {

        closeGift();

    }

});


// ===============================
// FINAL SURPRISE
// ===============================

function finalSurprise() {

    // Switch screen

    document.getElementById("giftsScreen")
        .classList.remove("active");

    setTimeout(() => {

        document.getElementById("finalScreen")
            .classList.add("active");

        createFlowerBurst();

    }, 250);

}


// ===============================
// FLOWER + PARTY BURST
// ===============================

function createFlowerBurst() {

    const symbols = [

        "🌸",
        "🌹",
        "🌷",
        "💖",
        "✨",
        "✦",
        "♡",
        "⭐",
        "🎀",
        "💫"

    ];

    const burst = document.getElementById("burst");

    for (let i = 0; i < 100; i++) {

        const piece =
            document.createElement("div");

        piece.classList.add("burst-piece");

        piece.textContent =
            symbols[
            Math.floor(
                Math.random() *
                symbols.length
            )
            ];

        const angle =
            Math.random() * Math.PI * 2;

        const distance =
            250 + Math.random() * 500;

        const x =
            Math.cos(angle) * distance;

        const y =
            Math.sin(angle) * distance;

        piece.style.setProperty(
            "--x",
            x + "px"
        );

        piece.style.setProperty(
            "--y",
            y + "px"
        );

        piece.style.setProperty(
            "--rotate",
            Math.random() * 720 + "deg"
        );

        piece.style.animationDelay =
            Math.random() * .25 + "s";

        burst.appendChild(piece);


        setTimeout(() => {

            piece.remove();

        }, 2600);

    }

}


// ===============================
// RESTART
// ===============================

function restartExperience() {

    document.getElementById("finalScreen")
        .classList.remove("active");

    setTimeout(() => {

        document.getElementById("startScreen")
            .classList.add("active");

    }, 200);

}


// ===============================
// SOUND BUTTON
// ===============================

let soundOn = false;

function toggleSound() {

    soundOn = !soundOn;

    const button =
        document.getElementById("soundBtn");

    if (soundOn) {

        button.textContent = "♫";

        showTemporaryMessage(
            "Music button ready 🎵"
        );

    } else {

        button.textContent = "♪";

    }

}


// ===============================
// SMALL MESSAGE
// ===============================

function showTemporaryMessage(text) {

    const message =
        document.createElement("div");

    message.textContent = text;

    message.style.position = "fixed";

    message.style.bottom = "80px";

    message.style.left = "50%";

    message.style.transform =
        "translateX(-50%)";

    message.style.padding =
        "12px 20px";

    message.style.background =
        "rgba(20,15,28,.95)";

    message.style.border =
        "1px solid rgba(255,255,255,.1)";

    message.style.borderRadius =
        "100px";

    message.style.color =
        "white";

    message.style.fontSize =
        "12px";

    message.style.zIndex =
        "500";

    document.body.appendChild(message);

    setTimeout(() => {

        message.remove();

    }, 1800);

}