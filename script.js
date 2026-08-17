// ==========================================
// FUNNY KEYBOARD
// ==========================================


// ==========================================
// SOUND FILES
// ==========================================

const sounds = {

    Q: {
        file: "sounds/alarm.wav",
        name: "Alarm 🚨"
    },

    W: {
        file: "sounds/cartoon-laugh.wav",
        name: "Cartoon Laugh 😂"
    },

    E: {
        file: "sounds/cartoon-melody.wav",
        name: "Cartoon Melody 🎵"
    },

    R: {
        file: "sounds/clown.wav",
        name: "Clown 🤡"
    },

    T: {
        file: "sounds/creepy.wav",
        name: "Creepy 👻"
    },

    Y: {
        file: "sounds/crowd-laugh.wav",
        name: "Crowd Laugh 😂"
    },

    U: {
        file: "sounds/drum.wav",
        name: "Drum 🥁"
    },

    I: {
        file: "sounds/extra-bonus.wav",
        name: "Extra Bonus 🎁"
    },

    O: {
        file: "sounds/fail.wav",
        name: "Fail ❌"
    },

    P: {
        file: "sounds/failure-piano.wav",
        name: "Failure Piano 🎹"
    },


    A: {
        file: "sounds/falling-into-mud.wav",
        name: "Falling Into Mud 💩"
    },

    S: {
        file: "sounds/game-lose-tone.wav",
        name: "Game Lose Tone 🎮"
    },

    D: {
        file: "sounds/game-not.wav",
        name: "Game Not ❓"
    },

    F: {
        file: "sounds/game-over.wav",
        name: "GAME OVER 💀"
    },

    G: {
        file: "sounds/hit-and-birds.wav",
        name: "Hit & Birds 🐦"
    },

    H: {
        file: "sounds/kid-voice.wav",
        name: "Kid Voice 👶"
    },

    J: {
        file: "sounds/metallic-boing-hit.wav",
        name: "Metallic Boing 🔔"
    },

    K: {
        file: "sounds/positive-sound.wav",
        name: "Positive Sound 👍"
    },

    L: {
        file: "sounds/sad-party-horn.wav",
        name: "Sad Party Horn 🎺"
    },


    Z: {
        file: "sounds/sneeze.wav",
        name: "Sneeze 🤧"
    },

    X: {
        file: "sounds/squeaky-toy-hits.wav",
        name: "Squeaky Toy 🧸"
    },

    C: {
        file: "sounds/strong-fart.wav",
        name: "STRONG FART 💨"
    },

    V: {
        file: "sounds/system-break.wav",
        name: "SYSTEM BREAK 💻"
    },

    B: {
        file: "sounds/video-game.wav",
        name: "Video Game 🎮"
    },


    // Special keys

    N: {
        file: "sounds/positive-sound.wav",
        name: "Bonus Positive 👍"
    },

    M: {
        file: "sounds/clown.wav",
        name: "Random Clown 🤡"
    },

    SPACE: {
        file: "sounds/drum.wav",
        name: "SPACE DRUM 🥁"
    },

    ENTER: {
        file: "sounds/game-over.wav",
        name: "ENTER GAME OVER 💀"
    },

    BACKSPACE: {
        file: "sounds/fail.wav",
        name: "BACKSPACE FAIL ❌"
    }

};


// ==========================================
// SETTINGS
// ==========================================

let volume = 1;

let muted = false;


// ==========================================
// PLAY SOUND
// ==========================================

function playSound(key) {

    key = key.toUpperCase();


    // If this key doesn't have a sound
    if (!sounds[key]) {

        return;

    }


    const sound = sounds[key];


    const audio = new Audio(sound.file);


    audio.volume = muted ? 0 : volume;


    audio.currentTime = 0;


    audio.play().catch(function(error) {

        console.log("Sound could not play:", error);

    });


    // Show key message

    document.getElementById("message").textContent =
        "You pressed: " + key + " 😂";


    // Show sound name

    document.getElementById("soundDisplay").textContent =
        "Sound: " + sound.name;


    // Animate key

    animateKey(key);


    // Screen flash

    document.body.classList.remove("flash");


    void document.body.offsetWidth;


    document.body.classList.add("flash");

}


// ==========================================
// ANIMATE KEY
// ==========================================

function animateKey(key) {

    const button =
        document.querySelector(
            `.key[data-key="${key}"]`
        );


    if (!button) {

        return;

    }


    button.classList.add("active");


    setTimeout(function() {

        button.classList.remove("active");

    }, 120);

}


// ==========================================
// CLICKING THE ON-SCREEN KEYS
// ==========================================

const keys =
    document.querySelectorAll(".key");


keys.forEach(function(button) {


    button.addEventListener(
        "click",
        function() {


            const key =
                button.dataset.key;


            playSound(key);


        }
    );


});


// ==========================================
// REAL COMPUTER KEYBOARD
// ==========================================

document.addEventListener(
    "keydown",
    function(event) {


        let key;


        // Space

        if (event.code === "Space") {

            key = "SPACE";

        }


        // Enter

        else if (event.code === "Enter") {

            key = "ENTER";

        }


        // Backspace

        else if (event.code === "Backspace") {

            key = "BACKSPACE";

        }


        // Normal keys

        else {

            key =
                event.key.toUpperCase();

        }


        playSound(key);


    }
);


// ==========================================
// VOLUME
// ==========================================

const volumeSlider =
    document.getElementById("volume");


volumeSlider.addEventListener(
    "input",
    function() {

        volume =
            Number(volumeSlider.value);

    }
);


// ==========================================
// MUTE
// ==========================================

const muteButton =
    document.getElementById("muteButton");


muteButton.addEventListener(
    "click",
    function() {


        muted = !muted;


        if (muted) {

            muteButton.textContent =
                "🔊 Unmute";

        }

        else {

            muteButton.textContent =
                "🔇 Mute";

        }

    }
);


// ==========================================
// RANDOM SOUND
// ==========================================

const randomButton =
    document.getElementById("randomButton");


randomButton.addEventListener(
    "click",
    function() {


        const availableKeys =
            Object.keys(sounds);


        const randomIndex =
            Math.floor(
                Math.random() *
                availableKeys.length
            );


        const randomKey =
            availableKeys[randomIndex];


        playSound(randomKey);


    }
);