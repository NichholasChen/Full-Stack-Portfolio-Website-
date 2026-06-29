const moneyButton = document.getElementById("moneyButton");
const workButton = document.getElementById("workButton");
const casinoButton = document.getElementById("casinoButton");

const casino = document.getElementById("casino");

const moneyCounter = document.getElementById("moneyCounter");
const jailText = document.getElementById("jail");

const spinButton = document.getElementById("spinButton");
const allButton = document.getElementById("allButton");

const cheatToggle = document.getElementById("cheatToggle");
const cheatLabel = document.getElementById("cheatLabel");
const cheatBox = document.getElementById("cheatBox");

const betInput = document.getElementById("bet");

const slots = document.getElementById("slots");
const result = document.getElementById("result");

const stats = document.getElementById("stats");

const resetButton = document.getElementById("resetButton");



// =====================
// LOAD SAVE
// =====================

let money = Number(localStorage.getItem("money")) || 0;
let wins = Number(localStorage.getItem("wins")) || 0;
let losses = Number(localStorage.getItem("losses")) || 0;

let jailed = false;
let cheating = false;

let jailInterval;



// =====================
// SAVE
// =====================

function save(){

    localStorage.setItem("money", money);
    localStorage.setItem("wins", wins);
    localStorage.setItem("losses", losses);

}



// =====================
// UPDATE
// =====================

function update(){

    save();

    moneyCounter.textContent =
        "Money: $" + money;

    stats.textContent =
        "Wins: " + wins +
        "   Losses: " + losses;

    checkJail();

}



// =====================
// ENABLE/DISABLE GAME
// =====================

function checkJail(){

    const disabled = jailed;

    moneyButton.disabled = disabled;
    workButton.disabled = disabled;
    casinoButton.disabled = disabled;

    spinButton.disabled = disabled;
    allButton.disabled = disabled;

    cheatToggle.disabled = disabled;

    betInput.disabled = disabled;

    resetButton.disabled = disabled;

}



// =====================
// JAIL
// =====================

function startJailTimer(){

    jailed = true;

    let jailTime =
        Number(localStorage.getItem("jailTime"));

    if(!jailTime){

        jailTime =
            Date.now() + 60000;

        localStorage.setItem(
            "jailTime",
            jailTime
        );

    }

    clearInterval(jailInterval);

    jailInterval = setInterval(()=>{

        const remaining =
            Math.ceil(
                (jailTime - Date.now()) / 1000
            );

        if(remaining <= 0){

            jailed = false;

            localStorage.removeItem("jailTime");

            jailText.textContent = "";

            clearInterval(jailInterval);

            checkJail();

        }
        else{

            jailText.textContent =
                "🚔 ARRESTED: " +
                remaining +
                " seconds remaining";

        }

    },1000);

    checkJail();

}



// =====================
// CAUGHT
// =====================

function caught(){

    cheating = false;

    cheatToggle.checked = false;

    cheatLabel.textContent =
        "Cheat OFF";

    result.textContent =
        "🚔 You were caught cheating!";

    startJailTimer();

}



// =====================
// MONEY
// =====================

moneyButton.onclick = ()=>{

    if(jailed) return;

    money += 10;

    update();

};



// =====================
// WORK
// =====================

workButton.onclick = ()=>{

    if(jailed) return;

    money += 50;

    update();

};



// =====================
// OPEN CASINO
// =====================

casinoButton.onclick = ()=>{

    if(jailed) return;

    casino.classList.toggle("hidden");

};



// =====================
// CHEAT TOGGLE
// =====================

cheatToggle.onchange = ()=>{

    if(jailed){

        cheatToggle.checked = false;
        return;

    }

    cheating = cheatToggle.checked;

    cheatLabel.textContent =
        cheating ?
        "Cheat ON" :
        "Cheat OFF";

    result.textContent =
        cheating ?
        "⚠ Cheat Enabled" :
        "Cheat Disabled";

};



spinButton.onclick = async () => {

    if (jailed) return;

    const bet = Number(betInput.value);

    if (bet <= 0) {
        result.textContent = "Enter a valid bet.";
        return;
    }

    if (bet > money) {
        result.textContent = "Not enough money.";
        return;
    }

    // Prevent multiple spins
    spinButton.disabled = true;
    allButton.disabled = true;

    // Animate slots for suspense
    for (let i = 0; i < 20; i++) {

        const x = Math.floor(Math.random() * 9) + 1;
        const y = Math.floor(Math.random() * 9) + 1;
        const z = Math.floor(Math.random() * 9) + 1;

        slots.textContent = `${x} | ${y} | ${z}`;

        await new Promise(resolve => setTimeout(resolve, 75));
    }

    // 20% chance of getting caught while cheating
    if (cheating && Math.random() < 0.20) {

        caught();

        spinButton.disabled = false;
        allButton.disabled = false;
        return;
    }

    let a, b, c;

    if (cheating) {

        if (Math.random() < 0.80) {

            a = Math.floor(Math.random() * 9) + 1;
            b = a;
            c = a;

        } else {

            a = Math.floor(Math.random() * 9) + 1;
            b = Math.floor(Math.random() * 9) + 1;
            c = Math.floor(Math.random() * 9) + 1;

        }

    } else {

        a = Math.floor(Math.random() * 9) + 1;
        b = Math.floor(Math.random() * 9) + 1;
        c = Math.floor(Math.random() * 9) + 1;

    }

    // Show final result
    slots.textContent = `${a} | ${b} | ${c}`;

    if (a === b && b === c) {

        const prize = bet * 5;
        money += prize;
        wins++;

        result.textContent = `🎰 JACKPOT! +$${prize}`;

    } else if (a === b || a === c || b === c) {

        const prize = bet * 2;
        money += prize;
        wins++;

        result.textContent = `🎲 Pair! +$${prize}`;

    } else {

        money -= bet;
        losses++;

        result.textContent = `❌ Lost -$${bet}`;

    }

    update();

    spinButton.disabled = jailed;
    allButton.disabled = jailed;
};

// =====================
// ALL IN
// =====================

allButton.onclick = () => {

    if (jailed) return;

    betInput.value = money;

};



// =====================
// RESET
// =====================

resetButton.onclick = () => {

    if (jailed) return;

    money = 0;
    wins = 0;
    losses = 0;

    cheating = false;

    cheatToggle.checked = false;
    cheatLabel.textContent = "Cheat OFF";

    slots.textContent = "? | ? | ?";
    result.textContent = "";

    localStorage.setItem("money", 0);
    localStorage.setItem("wins", 0);
    localStorage.setItem("losses", 0);

    update();

};



// =====================
// LOAD JAIL
// =====================

if (localStorage.getItem("jailTime")) {

    startJailTimer();

}



// =====================
// START GAME
// =====================

cheatToggle.checked = false;
cheatLabel.textContent = "Cheat OFF";

update();