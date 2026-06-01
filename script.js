// =======================
// VYZZZ PvP Academy Pro
// XP + Rank + Level System
// =======================

let xp =
Number(localStorage.getItem("xp")) || 0;

updateProfile();

function gainXP(){

xp += 50;

localStorage.setItem(
"xp",
xp
);

updateProfile();

}

// =======================
// Update Profile
// =======================

function updateProfile(){

let rank = "Noob";
let level = 1;

if(xp >= 100){
rank = "Rookie";
level = 2;
}

if(xp >= 300){
rank = "Fighter";
level = 3;
}

if(xp >= 600){
rank = "Elite";
level = 4;
}

if(xp >= 1000){
rank = "Hunter";
level = 5;
}

if(xp >= 2000){
rank = "Bounty Hunter";
level = 6;
}

if(xp >= 5000){
rank = "PvP Master";
level = 7;
}

if(xp >= 10000){
rank = "King of PvP";
level = 8;
}

// Update Text

document.getElementById("xp").innerText =
xp;

document.getElementById("rank").innerText =
rank;

document.getElementById("level").innerText =
level;

// Progress Bar

let progress =
Math.min(
(xp / 10000) * 100,
100
);

document.getElementById("progress")
.style.width =
progress + "%";

document.getElementById("progressText")
.innerText =
Math.floor(progress) + "%";

}

// =======================
// Reset Progress
// =======================

function resetProgress(){

if(confirm(
"Reset semua progress?"
)){

xp = 0;

localStorage.removeItem(
"xp"
);

updateProfile();

}

}

// =======================
// Daily Reward
// =======================

function claimDaily(){

xp += 100;

localStorage.setItem(
"xp",
xp
);

updateProfile();

alert(
"🎁 Daily Reward +100 XP!"
);

}

// =======================
// Future Features Placeholder
// =======================

function openAimTrainer(){

alert(
"🎯 Aim Trainer Coming Soon"
);

}

function openQuiz(){

alert(
"🧠 Quiz Center Coming Soon"
);

}

function openPvPLab(){

alert(
"⚔ PvP Lab Coming Soon"
);

}
// =======================
// AIM TRAINER V2
// =======================

let score = 0;
let clicks = 0;
let timeLeft = 30;
let timer;

let highScore =
Number(
localStorage.getItem(
"highScore"
)
) || 0;

document.getElementById(
"highScore"
).innerText =
highScore;

const target =
document.getElementById(
"target"
);

function startAimTrainer(){

score = 0;
clicks = 0;
timeLeft = 30;

document.getElementById(
"score"
).innerText = score;

document.getElementById(
"time"
).innerText = timeLeft;

target.style.display =
"block";

moveTarget();

clearInterval(timer);

timer = setInterval(()=>{

timeLeft--;

document.getElementById(
"time"
).innerText =
timeLeft;

if(timeLeft <= 0){

clearInterval(timer);

target.style.display =
"none";

finishAimTrainer();

}

},1000);

}

function moveTarget(){

const area =
document.getElementById(
"aimArea"
);

const maxX =
area.clientWidth - 60;

const maxY =
area.clientHeight - 60;

target.style.left =
Math.random()*maxX+"px";

target.style.top =
Math.random()*maxY+"px";

}

target.addEventListener(
"click",
()=>{

score++;
clicks++;

document.getElementById(
"score"
).innerText =
score;

moveTarget();

updateAccuracy();

}
);

document.getElementById(
"aimArea"
).addEventListener(
"click",
()=>{

clicks++;

updateAccuracy();

}
);

function updateAccuracy(){

let accuracy =
Math.floor(
(score/clicks)*100
);

if(isNaN(accuracy))
accuracy = 0;

document.getElementById(
"accuracy"
).innerText =
accuracy;

}

function finishAimTrainer(){

if(score > highScore){

highScore = score;

localStorage.setItem(
"highScore",
highScore
);

document.getElementById(
"highScore"
).innerText =
highScore;

}

xp += score * 5;

localStorage.setItem(
"xp",
xp
);

updateProfile();

alert(
"🎯 Training selesai!\n\nScore: "
+ score +
"\nXP +" +
(score*5)
);

}