var quotes = [
    {text: "The best way to predict the future is to invent it.",author: "Alan Kay"},
    {text: "Life is 10% what happens to us and 90% how we react to it.",author: "Charles R. Swindoll"},
    {text: "The only way to do great work is to love what you do.",author: "Steve Jobs"},
    {text: "If you can dream it, you can achieve it.",author: "Zig Ziglar"},
    {text: "Success is not the key to happiness. Happiness is the key to success.",author: "Albert Schweitzer"},
    {text: "In the middle of every difficulty lies opportunity.",author: " Albert Einstein"},
    {text: "What you get by achieving your goals is not as important as what you become by achieving your goals.",author: "Zig Ziglar"},
    {text: "Believe you can and you're halfway there.",author: "Theodore Roosevelt"},
    {text: "Your time is limited, so don't waste it living someone else's life.",author: "Steve Jobs"},
    {text: "The only limit to our realization of tomorrow will be our doubts of today.",author: "Franklin D. Roosevelt"}

]
const quoteText = document.getElementById("quoteText"); 
const newQuoteBtn = document.getElementById("newQuoteBtn");
const quoteAuthor = document.getElementById("quoteAuthor");

function showRandomQuote() {
    const randomIndex = Math.floor(Math.random () * quotes.length);
    quoteText.textContent = quotes[randomIndex].text;
    quoteAuthor.textContent = quotes[randomIndex].author;   
}

window.onload = showRandomQuote;
newQuoteBtn.addEventListener("click", showRandomQuote);
