
// WELCOME SCREEN
const openButton = document.getElementById("open-surprise");
const welcomeScreen = document.querySelector(".welcome-screen");
const surpriseWorld = document.getElementById("surprise-world");

if (openButton && welcomeScreen && surpriseWorld) {
    openButton.addEventListener("click", function () {
        welcomeScreen.style.display = "none";
        surpriseWorld.style.display = "block";
        window.scrollTo({ top: 0, behavior: "smooth" });
        const backgroundMusic = document.getElementById("background-music");

if (backgroundMusic) {
    backgroundMusic.play().catch(error => {
        console.log("Music playback was blocked:", error);
    });
}
    });
}


// SCRATCH CARD INTERACTION
const scratchOption = document.getElementById("scratch-option");
const scratchModal = document.getElementById("scratch-modal");
const closeScratch = document.getElementById("close-scratch");
const scratchCanvas = document.getElementById("scratch-canvas");

if (scratchOption && scratchModal && closeScratch && scratchCanvas) {
    const ctx = scratchCanvas.getContext("2d", {
    willReadFrequently: true
});

    let isScratching = false;
    let scratchRevealed = false;

    function setupScratchCard() {
        scratchRevealed = false;
        ctx.globalCompositeOperation = "source-over";

        const gradient = ctx.createLinearGradient(0, 0, 320, 180);
        gradient.addColorStop(0, "#e9a6c4");
        gradient.addColorStop(1, "#c7a2e9");

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 320, 180);

        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 21px Arial";
        ctx.textAlign = "center";
        ctx.fillText("Scratch Me! ✨", 160, 95);

        ctx.font = "15px Arial";
        ctx.fillText("Reveal your surprise", 160, 125);

        ctx.globalCompositeOperation = "destination-out";
    }

    function getScratchPosition(event) {
        const rect = scratchCanvas.getBoundingClientRect();

        return {
            x: (event.clientX - rect.left) * 320 / rect.width,
            y: (event.clientY - rect.top) * 180 / rect.height
        };
    }

    scratchOption.addEventListener("click", function () {
        scratchModal.style.display = "flex";
        setupScratchCard();
    });

    closeScratch.addEventListener("click", function () {
        scratchModal.style.display = "none";
    });

    scratchCanvas.addEventListener("pointerdown", function (event) {
        if (scratchRevealed) return;

        isScratching = true;
        scratchCanvas.setPointerCapture(event.pointerId);

        const pos = getScratchPosition(event);
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, 22, 0, Math.PI * 2);
        ctx.fill();
    });

    scratchCanvas.addEventListener("pointermove", function (event) {
        if (!isScratching || scratchRevealed) return;

        const pos = getScratchPosition(event);
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, 22, 0, Math.PI * 2);
        ctx.fill();
    });

    function stopScratching() {
        isScratching = false;
        if (scratchRevealed) return;

        const pixels = ctx.getImageData(0, 0, 320, 180).data;
        let transparent = 0;

        for (let i = 3; i < pixels.length; i += 4) {
            if (pixels[i] < 128) transparent++;
        }

        if (transparent / (320 * 180) > 0.38) {
            scratchRevealed = true;
            ctx.clearRect(0, 0, 320, 180);
        }
    }

    scratchCanvas.addEventListener("pointerup", stopScratching);
    scratchCanvas.addEventListener("pointercancel", stopScratching);
}


// SECRET LETTER INTERACTION
const letterOption = document.getElementById("letter-option");
const letterModal = document.getElementById("letter-modal");
const closeLetter = document.getElementById("close-letter");

if (letterOption && letterModal && closeLetter) {
    letterOption.addEventListener("click", function () {
        letterModal.style.display = "flex";
    });

    closeLetter.addEventListener("click", function () {
        letterModal.style.display = "none";
    });
}


// VIRTUAL GIFT INTERACTION
const giftOption = document.getElementById("gift-option");
const giftModal = document.getElementById("gift-modal");
const giftClose = document.getElementById("gift-close");
const giftMessage = document.getElementById("gift-message");

const giftSurprises = [
    {
        title: "A Birthday Wish 🌸",
        message: "May every new day bring you happiness, laughter and beautiful opportunities. Happy Birthday, Ranju!"
    },
    {
        title: "A Lotus for You 🪷",
        message: "Like a lotus, keep growing beautifully and shining in your own way. Never stop believing in yourself!"
    },
    {
        title: "A Wish for Your Future ✨",
        message: "May your dreams come true, your hard work bring success and your future be filled with wonderful adventures."
    }
];

if (giftOption && giftModal && giftClose && giftMessage) {
    giftOption.addEventListener("click", function () {
        giftModal.style.display = "block";
    });

    giftClose.addEventListener("click", function () {
        giftModal.style.display = "none";
    });

    document.querySelectorAll(".gift-box").forEach(function (box) {
        box.addEventListener("click", function () {
            const giftNumber = Number(this.dataset.gift);
            const surprise = giftSurprises[giftNumber];

            if (!surprise) return;

            giftMessage.innerHTML = `
                <div>🪷</div>
                <h3>${surprise.title}</h3>
                <p>${surprise.message}</p>
            `;
        });
    });
}


// MEMORY GALLERY INTERACTION
const galleryOption = document.getElementById("gallery-option");
const galleryModal = document.getElementById("gallery-modal");
const galleryClose = document.getElementById("gallery-close");

if (galleryOption && galleryModal && galleryClose) {
    galleryOption.addEventListener("click", function () {
        galleryModal.style.display = "block";
    });

    galleryClose.addEventListener("click", function () {
        galleryModal.style.display = "none";
    });

    galleryModal.addEventListener("click", function (event) {
        if (event.target === galleryModal) {
            galleryModal.style.display = "none";
        }
    });
}



// LITTLE GAMES - LOTUS CATCHING CHALLENGE

const gameOption = document.getElementById("game-option");
const gameModal = document.getElementById("game-modal");
const gameClose = document.getElementById("game-close");
const lotusTarget = document.getElementById("lotus-target");
const gameScore = document.getElementById("game-score");
const gameTimer = document.getElementById("game-timer");
const gameMessage = document.getElementById("game-message");
const gameStart = document.getElementById("game-start");
const gameArea = document.getElementById("game-area");

let score = 0;
let timeLeft = 30;
let gameInterval = null;
let gameRunning = false;

function moveLotus() {
    const maxX = gameArea.clientWidth - lotusTarget.offsetWidth;
    const maxY = gameArea.clientHeight - lotusTarget.offsetHeight;

    lotusTarget.style.left = Math.random() * maxX + "px";
    lotusTarget.style.top = Math.random() * maxY + "px";
}

if (
    gameOption && gameModal && gameClose &&
    lotusTarget && gameScore && gameTimer &&
    gameMessage && gameStart && gameArea
) {
    gameOption.addEventListener("click", function () {
        gameModal.style.display = "block";
        gameMessage.textContent = "Press Start to catch lotus flowers!";
    });

    gameStart.addEventListener("click", function () {
        clearInterval(gameInterval);

        score = 0;
        timeLeft = 30;
        gameRunning = true;

        gameScore.textContent = score;
        gameTimer.textContent = timeLeft;
        gameMessage.textContent = "Catch those lotus flowers! 🪷";
        gameStart.textContent = "Playing...";
        lotusTarget.style.display = "block";

        moveLotus();

        gameInterval = setInterval(function () {
            timeLeft--;
            gameTimer.textContent = timeLeft;

            if (timeLeft <= 0) {
                clearInterval(gameInterval);
                gameRunning = false;
                lotusTarget.style.display = "none";
                gameMessage.textContent =
                    "Time's up! You caught " + score + " lotus flowers! 🌸";
                gameStart.textContent = "Play Again 🎮";
            }
        }, 1000);
    });

    lotusTarget.addEventListener("click", function () {
        if (!gameRunning) return;

        score++;
        gameScore.textContent = score;
        moveLotus();
    });

    gameClose.addEventListener("click", function () {
        clearInterval(gameInterval);
        gameRunning = false;
        gameModal.style.display = "none";
    });

    gameModal.addEventListener("click", function (event) {
        if (event.target === gameModal) {
            clearInterval(gameInterval);
            gameRunning = false;
            gameModal.style.display = "none";
        }
    });
}



// LOTUS GARDEN

const lotusOption = document.getElementById("lotus-option");
const gardenModal = document.getElementById("garden-modal");
const gardenClose = document.getElementById("garden-close");
const growLotus = document.getElementById("grow-lotus");
const lotusFlowers = document.getElementById("lotus-flowers");
const gardenMessage = document.getElementById("garden-message");
const flowerCountDisplay = document.getElementById("flower-count");

let flowerCount = 0;

const flowerTypes = ["🪷", "🌸", "🌺", "🌼", "💮"];

if (
    lotusOption && gardenModal && gardenClose &&
    growLotus && lotusFlowers && gardenMessage &&
    flowerCountDisplay
) {
    lotusOption.addEventListener("click", function () {
        gardenModal.style.display = "block";
    });

    growLotus.addEventListener("click", function () {
        if (flowerCount >= 10) return;

        flowerCount++;

        const flower = document.createElement("span");
        flower.textContent =
            flowerTypes[Math.floor(Math.random() * flowerTypes.length)];

        lotusFlowers.appendChild(flower);

        flowerCountDisplay.textContent = flowerCount;

        if (flowerCount === 10) {
            gardenMessage.textContent =
                "Your garden is full of beauty! Happy Birthday, Ranju! 🪷";
            growLotus.textContent = "Garden Complete! 💖";
            growLotus.disabled = true;
        } else {
            gardenMessage.textContent =
                "Beautiful! " + flowerCount + " flowers have bloomed! 🌸";
        }
    });

    gardenClose.addEventListener("click", function () {
        gardenModal.style.display = "none";
    });

    gardenModal.addEventListener("click", function (event) {
        if (event.target === gardenModal) {
            gardenModal.style.display = "none";
        }
    });
}



// ==============================
// BIRTHDAY CAKE & FINALE
// ==============================

const finaleOption = document.getElementById("finale-option");
const finaleModal = document.getElementById("finale-modal");
const finaleClose = document.getElementById("finale-close");
const lastSurprise = document.getElementById("last-surprise");
const finaleMessage = document.getElementById("finale-message");

const cakeModal = document.getElementById("cake-modal");
const cakeClose = document.getElementById("cake-close");
const makeWish = document.getElementById("make-wish");
const cakeMessage = document.getElementById("cake-message");

const birthdayMessages = [
    "तिमी मुस्कुराउँदा, दिन आफैँ सुन्दर बनेको जस्तो लाग्छ। 🌸",

    "तिम्रो जीवन सधैँ खुशी र सफलताले भरियोस्। जन्मदिनको शुभकामना! ❤️",

    "If happiness had a face, I think it would look a little like your smile. 💗",

    "Are you a shooting star? Because you make every moment magical! ✨",

    "तुम्हारी मुस्कान किसी खूबसूरत सुबह से कम नहीं है। ❤️",

    "अगर खुशियाँ फूल होतीं, तो तुम्हारी ज़िंदगी एक खूबसूरत बगीचा होती। 🌷",

    "Are you made of magic? Because you make ordinary moments special! ✨"
];

// Open cake
if (finaleOption && cakeModal) {
    finaleOption.addEventListener("click", function () {
        finaleModal.style.display = "none";
        cakeModal.style.display = "flex";

        cakeMessage.textContent =
            "A little cake, made with lots of love! 🎂";

        makeWish.textContent = "Make a Wish ✨";

        document.querySelectorAll(".flame").forEach(flame => {
            flame.style.display = "block";
        });
    });
}

// Close cake
if (cakeClose && cakeModal) {
    cakeClose.addEventListener("click", function () {
        cakeModal.style.display = "none";
    });
}

// Random birthday messages
if (makeWish && cakeMessage) {
    makeWish.addEventListener("click", function () {

        const randomMessage = birthdayMessages[
            Math.floor(Math.random() * birthdayMessages.length)
        ];

        cakeMessage.textContent = randomMessage;

        makeWish.textContent = "Another Wish? 💖";

    });
}

// Original finale controls
if (finaleClose && finaleModal) {
    finaleClose.addEventListener("click", function () {
        finaleModal.style.display = "none";
    });
}

if (lastSurprise && finaleMessage) {
    lastSurprise.addEventListener("click", function () {
        finaleMessage.textContent =
            "May every new chapter bring you happiness, courage and beautiful beginnings. Keep blooming, Ranju! 🪷💗";
    });
}


// BACKGROUND MUSIC
const backgroundMusic = document.getElementById("background-music");
const musicButton = document.getElementById("music-toggle");

if (backgroundMusic && musicButton) {
    musicButton.addEventListener("click", function () {
        if (backgroundMusic.paused) {
            backgroundMusic.play()
                .then(() => {
                    musicButton.textContent = "🔊 Music On";
                })
                .catch(error => {
                    console.log("Music could not play:", error);
                });
        } else {
            backgroundMusic.pause();
            musicButton.textContent = "🔇 Music Off";
        }
    });
}




// ==============================
// RANJU AI CHATBOT
// ==============================

const chatToggle = document.getElementById("ai-chat-toggle");
const chatWindow = document.getElementById("ai-chat-window");
const chatClose = document.getElementById("ai-chat-close");
const chatForm = document.getElementById("ai-chat-form");
const chatInput = document.getElementById("ai-chat-input");
const chatMessages = document.getElementById("ai-chat-messages");

let conversation = [];
let chatBusy = false;

// Open chatbot
if (chatToggle && chatWindow) {
    chatToggle.addEventListener("click", function () {
        chatWindow.style.display = "flex";
        chatInput.focus();
    });
}

// Close chatbot
if (chatClose && chatWindow) {
    chatClose.addEventListener("click", function () {
        chatWindow.style.display = "none";
    });
}

// Display messages safely
function addChatMessage(message, sender) {
    const messageElement = document.createElement("div");

    messageElement.className =
        sender === "user"
            ? "ai-message user-message"
            : "ai-message bot-message";

    messageElement.textContent = message;

    chatMessages.appendChild(messageElement);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    return messageElement;
}

// Send message to AI
if (chatForm && chatInput && chatMessages) {
    chatForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const userMessage = chatInput.value.trim();

        if (!userMessage || chatBusy) return;

        chatBusy = true;
        chatInput.disabled = true;

        addChatMessage(userMessage, "user");
        chatInput.value = "";

        conversation.push({
            role: "user",
            content: userMessage
        });

        const loadingMessage = addChatMessage(
            "Thinking... 🪷",
            "assistant"
        );

        const sendButton = chatForm.querySelector("button");
        if (sendButton) sendButton.disabled = true;

        try {
            const response = await fetch("/api/chat", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    messages: conversation.slice(-10)
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "AI request failed.");
            }

            if (typeof data.reply !== "string" || !data.reply.trim()) {
                throw new Error("The AI returned an empty reply.");
            }

            loadingMessage.textContent = data.reply;

            conversation.push({
                role: "assistant",
                content: data.reply
            });

            conversation = conversation.slice(-10);

        } catch (error) {
            console.error("Chatbot error:", error);

            loadingMessage.textContent =
                "Sorry! Something went wrong. Please try again. 🌸";

            conversation.pop();

        } finally {
            chatBusy = false;
            chatInput.disabled = false;

            if (sendButton) sendButton.disabled = false;

            chatInput.focus();
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }
    });
}

// BIRTHDAY VOICE GREETING
const voiceGreetingPlay = document.getElementById("play-greeting");
const voiceGreetingStop = document.getElementById("stop-greeting");
const voiceGreetingType = document.getElementById("voice-type");
const voiceGreetingLanguage = document.getElementById("greeting-language");

const birthdayGreetings = {
    en: "Hey, Ranju! Happy Birthday! I hope you have an amazing day filled with happiness, laughter, and lots of beautiful moments. Keep smiling, keep being yourself, and never stop chasing your dreams. Wishing you a wonderful year ahead. Enjoy your special day!",

    ne: "हेलो रञ्जु! जन्मदिनको धेरै धेरै शुभकामना! आजको दिन धेरै रमाइलो होस्। तिम्रो जीवनमा सधैँ खुशी, सफलता र सुन्दर पलहरू आइरहून्। आफ्नो सपना पूरा गर्दै अघि बढिरहनू। सधैँ मुस्कुराइरहनू। जन्मदिनको धेरै धेरै शुभकामना!"
};

function findBirthdayVoice(language, type) {
    const voices = window.speechSynthesis.getVoices();

    const matchingLanguage = voices.filter(voice =>
        language === "ne"
            ? voice.lang.toLowerCase().startsWith("ne")
            : voice.lang.toLowerCase().startsWith("en")
    );

    if (matchingLanguage.length === 0) return null;

    const femaleNames = /female|woman|zira|samantha|susan|karen|victoria|aria/i;
    const maleNames = /male|man|david|mark|guy|daniel|alex/i;

    const pattern = type === "female" ? femaleNames : maleNames;

    return matchingLanguage.find(voice => pattern.test(voice.name))
        || matchingLanguage[0];
}

if ("speechSynthesis" in window) {
    voiceGreetingPlay.addEventListener("click", function () {
        const voiceLotus = document.getElementById("voice-lotus");

if (voiceLotus) {
    voiceLotus.classList.remove("bloom");

    void voiceLotus.offsetWidth;

    voiceLotus.classList.add("bloom");
}
        window.speechSynthesis.cancel();

        const language = voiceGreetingLanguage.value;
        const type = voiceGreetingType.value;
        const voice = findBirthdayVoice(language, type);

        if (!voice) {
            alert(
                language === "ne"
                    ? "नेपाली आवाज यो डिभाइसमा उपलब्ध छैन। English आवाज प्रयोग गरेर हेर्नुहोस्।"
                    : "No English voice is available on this device."
            );
            return;
        }

        const message = new SpeechSynthesisUtterance(
            birthdayGreetings[language]
        );

        message.voice = voice;
        message.lang = language === "ne" ? "ne-NP" : "en-US";

message.rate = language === "ne" ? 0.82 : 0.88;

message.pitch = type === "female" ? 1.05 : 0.95;

message.volume = 1;
// START FLOATING PETALS
const floatingPetals = document.getElementById("floating-petals");

if (floatingPetals) {
    floatingPetals.classList.add("active");
}

// STOP PETALS WHEN GREETING FINISHES
message.onend = function () {
    if (floatingPetals) {
        floatingPetals.classList.remove("active");
    }
};

message.onerror = function () {
    if (floatingPetals) {
        floatingPetals.classList.remove("active");
    }
};
        window.speechSynthesis.speak(message);
    });

   voiceGreetingStop.addEventListener("click", function () {
    window.speechSynthesis.cancel();

    const floatingPetals = document.getElementById("floating-petals");

    if (floatingPetals) {
        floatingPetals.classList.remove("active");
    }
});
} else {
    alert("Sorry, your browser does not support voice greetings.");
}