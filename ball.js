const button = document.getElementById("button");
const question = document.getElementById("question");
const text = document.getElementById("text");

const responses = [
    "Yes!",
    "Definitely.",
    "Without a doubt.",
    "It is certain.",
    "Most likely.",
    "Maybe...",
    "Ask again later.",
    "The future is unclear.",
    "I can't tell yet.",
    "No.",
    "Definitely not.",
    "Don't count on it.",
    "Very doubtful.",
    "Nice try.",
    "Hmm...",
    "Absolutely!",
    "Signs point to yes.",
    "My sources say no."
];

button.addEventListener("click", () => {

    if(question.value.trim() === ""){
        text.textContent = "❗ Ask a question first.";
        question.focus();
        return;
    }

    button.disabled = true;
    button.textContent = "🎱 Shaking...";

    let count = 0;

    const animation = setInterval(() => {

        text.textContent = responses[Math.floor(Math.random()*responses.length)];

        count++;

        if(count === 18){

            clearInterval(animation);

            text.textContent = responses[Math.floor(Math.random()*responses.length)];

            button.disabled = false;
            button.textContent = "🎱 Shake the Ball";
        }

    },100);

});