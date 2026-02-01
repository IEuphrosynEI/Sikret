let pos = 'center';
let health = 3;
let currentLevel = 0; 
let walkInterval;
const player = document.getElementById('player');

const levels = [
    {
        msg: "Level 1: Let’s see how good your memory is... Where did we first meet?",
        L: "TikTok", R: "Facebook", correct: 'L'
    },
    {
        msg: "Level 2: After that, what was the thing that actually kept us talking?",
        L: "You just wouldn't leave me alone.", R: "Our matching chaotic energy.", correct: 'R'
    },
    {
        msg: "Level 3: Honestly though, despite all the things that happened... do I still like you?",
        L: "FUCKING YES OF COURSE", R: "oohhhlul hindi na", correct: 'L'
    },
    {
        msg: "Level 4: Like, A LOT. You're actually my favorite human. Do you get it now?",
        L: "Wait, say it one more time?", R: "I already do!.", correct: 'R'
    },
    {
        msg: "Final Level: So... will you be my Valentine?",
        L: "Um... I already have", R: "Yes! Absolutely yes!", correct: 'R'
    }
];

function startGame() {
    const overlay = document.getElementById('start-overlay');
    overlay.style.transition = "opacity 0.8s ease";
    overlay.style.opacity = "0";
    setTimeout(() => {
        overlay.style.display = "none";
        loadLevel();
    }, 800);
    const music = document.getElementById('bgm');
    music.volume = 0.1; // Set to 40% so it's sweet, not screaming
    music.play();       // The click on "Start" unlocks the audio for the whole session

    // Hide overlay and start game
    document.getElementById('start-overlay').style.display = 'none';
    loadLevel();
}

function loadLevel() {
    const data = levels[currentLevel];
    document.getElementById('msg').innerText = data.msg;
    document.getElementById('L').innerText = data.L;
    document.getElementById('R').innerText = data.R;
    player.style.left = "220px";
    pos = 'center';
}

function move(dir) {
    clearInterval(walkInterval);
    let frame = 1;
    walkInterval = setInterval(() => {
        player.style.backgroundImage = `url('walk${frame}.jpg')`;
        frame = frame >= 3 ? 1 : frame + 1;
    }, 100);

    if(dir === 'left') {
        player.style.left = "60px";
        player.style.transform = "scaleX(-1)";
        pos = 'L';
    } else {
        player.style.left = "360px";
        player.style.transform = "scaleX(1)";
        pos = 'R';
    }

    setTimeout(() => { 
        clearInterval(walkInterval);
        player.style.backgroundImage = "url('hero.jpg')"; 
    }, 400);
}

function jumpAndSelect() {
    if(pos === 'center') return;
    player.style.bottom = "120px";

    setTimeout(() => {
        player.style.bottom = "18px"; 
        
        if(pos === levels[currentLevel].correct) {
            currentLevel++; 
            if(currentLevel < levels.length) {
                alert("Correct! ❤️");
                loadLevel();
            } else {
                showFinalCelebration(); // Trigger the bouquet screen
            }
        } else {
            health--;
            document.getElementById('hp').innerText = "❤️".repeat(health) || "💀";
            alert("AWKWARD! Wrong choice!");
            if(health <= 0) {
                alert("GAME OVER! Love is hard.");
                location.reload();
            }
        }
    }, 400);
}

// NEW: The Final Celebration Screen Logic
function showFinalCelebration() {
    // Hide the game console
    document.querySelector('.console-body').style.display = 'none';
    document.querySelector('.health-display').style.display = 'none';
    document.querySelector('.title').innerText = "YES! ❤️";

    const celebration = document.createElement('div');
    celebration.id = 'final-screen';
    
    // Add your photo/video filenames here
    const mediaFiles = ['1.mp4', '2.mp4', '3.mp4', '4.mp4']; 
    let mediaHTML = '';
    
    mediaFiles.forEach((file, i) => {
        if(file.endsWith('.mp4')) {
            mediaHTML += `<video src="${file}" class="scattered media-${i}" autoplay loop muted></video>`;
        } else {
            mediaHTML += `<img src="${file}" class="scattered media-${i}">`;
        }
    });

    celebration.innerHTML = `
        <div class="wrapper">
            ${mediaHTML}
            <img src="flowers.jpg" class="bouquet" alt="Flowers">
            <h1 class="love-text">See you on Valentine's! ❤️</h1>
        </div>
    `;
    document.body.appendChild(celebration);
}