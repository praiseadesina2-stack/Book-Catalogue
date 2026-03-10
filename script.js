const quotes = [
    {
        text: "If you don’t want to lose your place in the race, pay attention to reading.",
        author: "Bishop David Oyedepo"
    },
    {
         text: "Today a reader, tomorrow a leader.",
        author: "Margaret Fuller"
    },
    {
         text: "The more that you read, the more things you will know. The more that you learn, the more places you'll go.",
        author: "Dr. Seuss"
       
    },
    {
        text: "Feed your mind with books, and it will feed your life.",
        author: "Bishop David Oyedepo"
    },
    {
        text: "A reader lives a thousand lives before he dies. The man who never reads lives only one.",
        author: "George R.R. Martin"
    },
    {
         text: "Knowledge is power, and reading is the pathway to knowledge.",
        author: "Bishop David Oyedepo"
    },
    {
        text: "Reading is to the mind what exercise is to the body.",
        author: "Joseph Addison"
    },
    {
        text: "Books are a uniquely portable magic.",
        author: "Stephen King"
    },
    {
        text: "The more that you read, the more things you will know. The more that you learn, the more places you'll go.",
        author: "Dr. Seuss"
    },
    {
        text: "Reading is the key that opens doors to success.",
        author: "Bishop David Oyedepo"
    }
];

function setRandomQuotes() {
    const q = quotes[Math.floor(Math.random() * quotes.length)];

    document.getElementById("quote-text").textContent = `“${q.text}”`;
    document.getElementById("quote-author").textContent = `— ${q.author}`;
}

setRandomQuotes();
