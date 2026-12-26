// =====================================
// CINEMATIC MODAL CONTROLS
// =====================================

const modalCloseTimers = new WeakMap();

function openCinematicModal(modal, displayType = "flex") {
    if (!modal) return;

    clearTimeout(modalCloseTimers.get(modal));

    modal.style.display = displayType;

    requestAnimationFrame(() => {
        modal.classList.add("modal-visible");
    });
}

function closeCinematicModal(modal) {
    if (!modal) return;

    modal.classList.remove("modal-visible");

    const timer = setTimeout(() => {
        if (!modal.classList.contains("modal-visible")) {
            modal.style.display = "none";
        }
    }, 450);

    modalCloseTimers.set(modal, timer);
}
// WELCOME SCREEN - CINEMATIC TRANSITION
const openButton = document.getElementById("open-surprise");
const welcomeScreen = document.querySelector(".welcome-screen");
const surpriseWorld = document.getElementById("surprise-world");

if (openButton && welcomeScreen && surpriseWorld) {
    openButton.addEventListener("click", function () {

        openButton.disabled = true;
        welcomeScreen.classList.add("leaving");

        setTimeout(function () {
            welcomeScreen.style.display = "none";

            surpriseWorld.style.display = "block";
            surpriseWorld.classList.add("world-entering");

            window.scrollTo({ top: 0, behavior: "smooth" });

            const backgroundMusic =
                document.getElementById("background-music");

            if (backgroundMusic) {
                backgroundMusic.play().catch(error => {
                    console.log("Music playback was blocked:", error);
                });
            }

            setTimeout(function () {
                surpriseWorld.classList.remove("world-entering");
            }, 1300);

        }, 900);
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
    let lastPosition = null;

    const canvasWidth = scratchCanvas.width;
    const canvasHeight = scratchCanvas.height;

    function setupScratchCard() {
        scratchRevealed = false;
        isScratching = false;
        lastPosition = null;

        ctx.globalCompositeOperation = "source-over";
        ctx.clearRect(0, 0, canvasWidth, canvasHeight);

        const gradient = ctx.createLinearGradient(
            0, 0, canvasWidth, canvasHeight
        );

        gradient.addColorStop(0, "#e9a6c4");
        gradient.addColorStop(1, "#c7a2e9");

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvasWidth, canvasHeight);

        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 21px Arial";
        ctx.textAlign = "center";
        ctx.fillText("Scratch Me! ✨", 160, 95);

        ctx.font = "15px Arial";
        ctx.fillText("Reveal your surprise", 160, 125);

        ctx.globalCompositeOperation = "destination-out";
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.lineWidth = 44;
    }

    function getScratchPosition(event) {
        const rect = scratchCanvas.getBoundingClientRect();

        return {
            x: (event.clientX - rect.left) * canvasWidth / rect.width,
            y: (event.clientY - rect.top) * canvasHeight / rect.height
        };
    }

    scratchOption.addEventListener("click", function () {
        openCinematicModal(scratchModal, "flex");
        setupScratchCard();
    });

    closeScratch.addEventListener("click", function () {
        closeCinematicModal(scratchModal);
        isScratching = false;
    });

    scratchCanvas.addEventListener("pointerdown", function (event) {
        if (scratchRevealed) return;

        event.preventDefault();

        isScratching = true;
        scratchCanvas.setPointerCapture(event.pointerId);

        lastPosition = getScratchPosition(event);

        ctx.beginPath();
        ctx.arc(lastPosition.x, lastPosition.y, 22, 0, Math.PI * 2);
        ctx.fill();
    });

    scratchCanvas.addEventListener("pointermove", function (event) {
        if (!isScratching || scratchRevealed) return;

        event.preventDefault();

        const position = getScratchPosition(event);

        ctx.beginPath();
        ctx.moveTo(lastPosition.x, lastPosition.y);
        ctx.lineTo(position.x, position.y);
        ctx.stroke();

        lastPosition = position;
    });

    function stopScratching() {
        isScratching = false;
        lastPosition = null;

        if (scratchRevealed) return;

        const pixels = ctx.getImageData(
            0, 0, canvasWidth, canvasHeight
        ).data;

        let transparent = 0;

        for (let i = 3; i < pixels.length; i += 4) {
            if (pixels[i] < 128) transparent++;
        }

        if (transparent / (canvasWidth * canvasHeight) > 0.20) {
            scratchRevealed = true;
            ctx.clearRect(0, 0, canvasWidth, canvasHeight);
        }
    }

    scratchCanvas.addEventListener("pointerup", stopScratching);
    scratchCanvas.addEventListener("pointercancel", stopScratching);
    scratchCanvas.addEventListener("lostpointercapture", stopScratching);
}

// SECRET LETTER INTERACTION
const letterOption = document.getElementById("letter-option");
const letterModal = document.getElementById("letter-modal");
const closeLetter = document.getElementById("close-letter");

if (letterOption && letterModal && closeLetter) {
    letterOption.addEventListener("click", function () {
        openCinematicModal(letterModal, "flex");
    });

    closeLetter.addEventListener("click", function () {
        closeCinematicModal(letterModal);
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
        openCinematicModal(giftModal, "block");
    });

    giftClose.addEventListener("click", function () {
        closeCinematicModal(giftModal);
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
        openCinematicModal(galleryModal, "block");
    });

    galleryClose.addEventListener("click", function () {
        closeCinematicModal(galleryModal);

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

// =====================================
// OPEN WHEN LETTERS - 10 ORIGINAL LETTERS
// =====================================

const openWhenLetterData = [
    {
        title: "On Your Birthday",
        body: `My dearest Ranju,

Happy Birthday!

Today is all about you, and I hope this new chapter of your life brings you countless reasons to smile.

I don't know how many birthdays I'll get to celebrate with you, or what our future holds, but I genuinely wish that every birthday of yours is filled with happiness, beautiful surprises and people who make you feel special.

You deserve beautiful things, Ranju. You deserve peaceful mornings, unforgettable nights, dreams that come true and a life that makes you proud.

I wish I could put all the happiness in the world into one little gift for you. Since I can't, I've made this little universe of words for you.

Never forget how special you are.

Happy Birthday, my Ranju.

With love,
Prasanna`
    },
    {
        title: "When You Miss Me",
        body: `Hey Ranju,

If you're reading this because you miss me, maybe somewhere in your heart a little memory brought you here.

I don't know what you're thinking right now, but I hope it makes you smile.

Distance, silence and time can change many things, but the memories we create remain a part of our story.

Sometimes I wish we could go back to those moments when everything felt simple and we didn't have to think so much about tomorrow.

If you ever remember me, I hope you remember the good moments, the silly conversations and the little things that once made us happy.

Take care of yourself, Ranju.

Some memories will always have a special place in my heart.

Yours,
Prasanna.`
    },
    {
        title: "When You're Sad",
        body: `Dear Ranju,

First of all, take a little breath.

I know life isn't always beautiful. Sometimes things don't happen the way we want, sometimes people misunderstand us, and sometimes even the strongest people need a moment to feel everything.

But please don't let one difficult day convince you that your entire life is going wrong.

You are capable of so many beautiful things.

I wish I could remind you that you deserve kindness, patience and happiness, especially on the days when you find it difficult to believe that yourself.

You don't have to be strong every single moment.

I hope tomorrow gives you a new reason to smile.

And remember, your happiness matters.

Always wishing the best for you,
Prasanna.`
    },
    {
        title: "When Nobody Understands",
        body: `Ranju,

Sometimes explaining what's happening inside your heart is harder than keeping everything silent.

You might have a thousand thoughts but not know how to express even one of them.

I just want you to know that your feelings matter.

You don't have to pretend to be happy all the time. You don't have to become someone else to be accepted.

Be yourself. Keep your beautiful dreams. Keep growing.

And never forget that you deserve people who listen to you without making you feel small.

I hope you always find someone who understands your silence as much as your words.

With warm wishes,
Prasanna.`
    },
    {
        title: "When You're Angry With Me",
        body: `Hey Ranju,

If you're opening this letter because you're angry with me, I won't tell you that you shouldn't be.

Maybe I made mistakes. Maybe there were moments when I didn't understand you properly. Maybe there were things I could have handled differently.

I'm not writing this to defend myself or make you forget anything.

I just want to acknowledge that I'm not perfect, and I have things to learn too.

Whatever happened between us, I hope we can both grow from it.

You deserve to have your feelings respected, even when we don't agree.

I hope life gives both of us the maturity to understand things we couldn't understand before.

Take care,
Prasanna.`
    },
    {
        title: "When You Doubt Yourself",
        body: `My dear Ranju,

I wish you could see yourself through the eyes of someone who genuinely wants to see you happy.

Please don't underestimate your abilities.

You have dreams waiting for you, opportunities you haven't discovered yet and so many beautiful experiences ahead.

Don't compare your journey with anyone else's.

You don't need to prove your worth to the entire world.

Work on your dreams, believe in your abilities and become someone your younger self would be proud of.

I hope you achieve everything you've ever quietly wished for.

Never stop believing in yourself.

Prasanna.`
    },
    {
        title: "When You Can't Sleep",
        body: `Hey, night owl Ranju,

It's one of those quiet nights, isn't it?

The world is getting silent, the stars are shining, and your mind probably has its own little universe of thoughts.

I hope you look at the moon someday and remember that even the darkest nights can have something beautiful in them.

Don't overthink everything tonight.

Tomorrow is another opportunity to laugh, learn, dream and experience something wonderful.

Close your eyes, let your thoughts settle and give yourself some peaceful rest.

Goodnight, Ranju.

May your dreams be as beautiful as the night sky.

Prasanna.`
    },
    {
        title: "When You Remember Our Past",
        body: `Ranju,

Do you ever think about how two people can become such an important part of each other's stories?

We had our own little world, our own conversations, our own moments and our own version of happiness.

Not everything was perfect. Not every chapter had a happy ending.

But I don't want to pretend that those moments meant nothing.

I am grateful for the memories, the lessons and the feelings that became part of my life.

I don't know how you remember our story, but I hope you can remember at least some of it with a smile.

Whatever happens in the future, that chapter will always be a part of my journey.

With sincerity,
Prasanna.`
    },
    {
        title: "When You Wonder About Our Future",
        body: `My Ranju,

I won't pretend that I know what the future has planned for us.

There are so many things in life that we cannot control.

I once imagined a future where we would grow together, achieve our dreams, make our families proud and celebrate all the little victories of life.

That dream was precious to me.

I still hope life brings beautiful things our way, but I also understand that a future has to be built with two people's happiness, choices and willingness.

Whatever happens, I genuinely want you to have a wonderful life.

And if our paths ever meet again in the way we once imagined, I hope we meet as better, wiser and happier versions of ourselves.

Until then, keep shining.

Prasanna.`
    },
    {
        title: "When You Need to Know You're Special",
        body: `To my Ranju,

There are some people who enter our lives and leave behind feelings that are difficult to put into words.

For me, you became one of those people.

I don't know whether I have ever expressed everything properly, but I want you to know that you have been important to me.

I have imagined beautiful things, hoped for possibilities and sometimes wished that life could be a little different.

But one thing I never want is for my feelings to become a burden on you.

You have your own dreams, your own choices and your own journey.

I want you to be happy, whether life takes you along a road I imagined or somewhere completely different.

If there's one thing I want you to remember from all these letters, it's this:

You are worthy of genuine love, respect, happiness and beautiful things.

Thank you for being a part of my story, Ranju.

Some words may fade, some moments may pass, but the beautiful memories will always remain.

With all the sincerity in my heart,

Prasanna.`
    }
];

// Get the letter window elements
const openWhenModal = document.getElementById("open-when-modal");
const openWhenTitle = document.getElementById("open-when-title");
const openWhenContent = document.getElementById("open-when-content");
const openWhenClose = document.getElementById("open-when-close");

// Open an envelope
document.querySelectorAll(".open-when-envelope").forEach((envelope) => {
    envelope.addEventListener("click", () => {
        const letterIndex = Number(envelope.dataset.letter);
        const selectedLetter = openWhenLetterData[letterIndex];

        if (!selectedLetter || !openWhenModal) return;

        // Envelope opening animation
        envelope.animate(
            [
                { transform: "scale(1) rotate(0deg)" },
                { transform: "scale(1.08) rotate(-3deg)" },
                { transform: "scale(0.95) rotate(3deg)" },
                { transform: "scale(1) rotate(0deg)" }
            ],
            { duration: 450, easing: "ease-in-out" }
        );

        openWhenTitle.textContent = selectedLetter.title;
        openWhenContent.textContent = selectedLetter.body;

        openWhenModal.style.display = "flex";
        document.body.style.overflow = "hidden";
    });
});

// Close the letter window
function closeOpenWhenLetter() {
    if (!openWhenModal) return;

    openWhenModal.style.display = "none";
    document.body.style.overflow = "";
}

if (openWhenClose) {
    openWhenClose.addEventListener("click", closeOpenWhenLetter);
}

// Close when clicking outside the paper
if (openWhenModal) {
    openWhenModal.addEventListener("click", (event) => {
        if (event.target === openWhenModal) {
            closeOpenWhenLetter();
        }
    });
}

// Close with Escape key
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeOpenWhenLetter();
    }
});



// MAGICAL GIFT BOX INTERACTION

const magicGiftOption = document.getElementById("magic-gift-option");
const magicGiftModal = document.getElementById("magic-gift-modal");
const magicGiftClose = document.getElementById("magic-gift-close");
const magicGiftBox = document.getElementById("magic-gift-box");
const magicGiftOpen = document.getElementById("magic-gift-open");
const magicGiftReveal = document.getElementById("magic-gift-reveal");

let magicGiftCloseTimer = null;

function closeMagicGiftModal() {
    if (!magicGiftModal) return;

    clearTimeout(magicGiftCloseTimer);

    magicGiftModal.classList.add("is-closing");

    magicGiftCloseTimer = setTimeout(() => {
        magicGiftModal.style.display = "none";
        magicGiftModal.classList.remove("is-closing");
        magicGiftCloseTimer = null;
    }, 450);
}

if (
    magicGiftOption &&
    magicGiftModal &&
    magicGiftClose &&
    magicGiftBox &&
    magicGiftOpen &&
    magicGiftReveal
) {
    magicGiftOption.addEventListener("click", function () {
        clearTimeout(magicGiftCloseTimer);
        magicGiftCloseTimer = null;

        magicGiftModal.classList.remove("is-closing");
        magicGiftModal.style.display = "flex";

        magicGiftBox.classList.remove("opened");
        magicGiftReveal.style.display = "none";
        magicGiftOpen.style.display = "inline-block";
    });

    magicGiftOpen.addEventListener("click", function () {
        magicGiftBox.classList.add("opened");
        magicGiftReveal.style.display = "block";
        magicGiftOpen.style.display = "none";
    });

    magicGiftClose.addEventListener("click", closeMagicGiftModal);

    magicGiftModal.addEventListener("click", function (event) {
        if (event.target === magicGiftModal) {
            closeMagicGiftModal();
        }
    });

    document.addEventListener("keydown", function (event) {
        if (
            event.key === "Escape" &&
            magicGiftModal.style.display === "flex"
        ) {
            closeMagicGiftModal();
        }
    });
}


// MAGICAL BUTTERFLY INTERACTION

const butterflyOption = document.getElementById("butterfly-option");
const butterflyModal = document.getElementById("butterfly-modal");
const butterflyClose = document.getElementById("butterfly-close");
const magicButterfly = document.getElementById("magic-butterfly");
const butterflyMessage = document.getElementById("butterfly-message");

let butterflyCloseTimer = null;

function closeButterflyModal() {
    if (!butterflyModal) return;

    clearTimeout(butterflyCloseTimer);

    butterflyModal.classList.add("is-closing");

    butterflyCloseTimer = setTimeout(() => {
        butterflyModal.style.display = "none";
        butterflyModal.classList.remove("is-closing");
        butterflyCloseTimer = null;
    }, 450);
}

if (
    butterflyOption &&
    butterflyModal &&
    butterflyClose &&
    magicButterfly &&
    butterflyMessage
) {
    butterflyOption.addEventListener("click", function () {
        clearTimeout(butterflyCloseTimer);
        butterflyCloseTimer = null;

        butterflyModal.classList.remove("is-closing");
        butterflyModal.style.display = "flex";

        butterflyMessage.style.display = "none";
        magicButterfly.style.transform = "";
    });

    magicButterfly.addEventListener("click", function () {
        butterflyMessage.style.display = "block";
        magicButterfly.style.transform = "scale(1.3)";
    });

    butterflyClose.addEventListener("click", closeButterflyModal);

    butterflyModal.addEventListener("click", function (event) {
        if (event.target === butterflyModal) {
            closeButterflyModal();
        }
    });

    document.addEventListener("keydown", function (event) {
        if (
            event.key === "Escape" &&
            butterflyModal.style.display === "flex"
        ) {
            closeButterflyModal();
        }
    });
}

// ==============================
// GRAND BIRTHDAY CELEBRATION
// ==============================

const grandCelebration = document.getElementById("celebration-effects");
const grandConfetti = document.getElementById("confetti-container");
const grandFireworks = document.getElementById("fireworks-container");

let grandFireworkTimer = null;

function startBirthdayCelebration() {
    if (!grandCelebration || !grandConfetti || !grandFireworks) return;

    grandConfetti.innerHTML = "";
    grandFireworks.innerHTML = "";

    // Create falling confetti
    const confettiColors = [
        "#ff69b4", "#ffd700", "#a78bfa",
        "#7ee8fa", "#ffffff", "#ff9fba"
    ];

    for (let i = 0; i < 65; i++) {
        const piece = document.createElement("div");
        piece.className = "confetti-piece";

        piece.style.left = Math.random() * 100 + "%";
        piece.style.background =
            confettiColors[Math.floor(Math.random() * confettiColors.length)];

        piece.style.setProperty("--fall-time", (3 + Math.random() * 3) + "s");
        piece.style.setProperty("--fall-delay", (Math.random() * 2) + "s");

        grandConfetti.appendChild(piece);
    }

    // Create fireworks
    function createFirework() {
        const burst = document.createElement("div");
        burst.className = "firework-burst";

        burst.style.setProperty("--firework-x", (10 + Math.random() * 80) + "%");
        burst.style.setProperty("--firework-y", (12 + Math.random() * 45) + "%");

        const colors = ["#ff69b4", "#ffd700", "#ffffff", "#a78bfa", "#7ee8fa"];

        for (let i = 0; i < 14; i++) {
            const particle = document.createElement("span");
            particle.className = "firework-particle";

            particle.style.setProperty("--angle", (i * (360 / 14)) + "deg");
            particle.style.setProperty("--distance", (45 + Math.random() * 55) + "px");
            particle.style.setProperty(
                "--firework-color",
                colors[Math.floor(Math.random() * colors.length)]
            );

            burst.appendChild(particle);
        }

        grandFireworks.appendChild(burst);

        setTimeout(() => burst.remove(), 1200);
    }

    createFirework();

    clearInterval(grandFireworkTimer);
    grandFireworkTimer = setInterval(createFirework, 850);
}

// Start celebration when the cake opens
const grandFinaleButton = document.getElementById("finale-option");

if (grandFinaleButton) {
    grandFinaleButton.addEventListener("click", () => {
        setTimeout(startBirthdayCelebration, 100);
    });
}

// Stop effects when the cake closes
const grandCakeClose = document.getElementById("cake-close");

if (grandCakeClose) {
    grandCakeClose.addEventListener("click", () => {
        clearInterval(grandFireworkTimer);
        grandFireworkTimer = null;

        if (grandConfetti) grandConfetti.innerHTML = "";
        if (grandFireworks) grandFireworks.innerHTML = "";
    });
}