const quotes = [
    "Believe in yourself.",
    "Never give up.",
    "Dream big and work hard.",
    "Success comes from consistency.",
    "Every day is a new opportunity."
];

const button = document.getElementById("quoteBtn");
const quoteDisplay = document.getElementById("quote");

button.addEventListener("click", generateQuote);

function generateQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);

    quoteDisplay.textContent = quotes[randomIndex];
}
generateQuote();