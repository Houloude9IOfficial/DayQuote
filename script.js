const quoteEndpoint = 'https://geek-quote-api.vercel.app/v1/quote';
let debugging = (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

const refreshButton = document.getElementById('refresh');
const copyButton = document.getElementById('copy');


refreshButton.addEventListener('click', async function() {
    console.log('Refresh button clicked');
    refreshButton.disabled = true;
    refreshButton.textContent = 'Loading...';
    await fetchQuote();
    refreshButton.disabled = false;
    refreshButton.textContent = 'New Quote';
});

copyButton.addEventListener('click', async function() {
    const quoteText = document.getElementById('quote').textContent;
    const quoteAuthor = document.getElementById('author').textContent;
    const fullQuote = `${quoteText} ${quoteAuthor}`;
    try {
        await navigator.clipboard.writeText(fullQuote);
        console.log('Quote copied to clipboard');
        copyButton.textContent = 'Copied!';
        setTimeout(() => {
            copyButton.textContent = 'Copy Quote';
        }, 2000);
    } catch (err) {
        console.error('Failed to copy: ', err);
    }
});

async function fetchQuote() {
    if (!debugging) {
    displayQuote({ quote: 'Loading...', author: '' });
    return;
    }
    try {
        const response = await fetch(quoteEndpoint);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        displayQuote(data);
    } catch (error) {
        console.error('Error fetching quote:', error);
    }
}

function displayQuote(quoteData) {
    const quoteText = document.getElementById('quote');
    const quoteAuthor = document.getElementById('author');
    quoteText.innerHTML = `&#8220;${quoteData.quote}&#8220;`;
    quoteAuthor.textContent = `- ${modifyAuthor(quoteData.author)}`;
}

document.addEventListener('DOMContentLoaded', async function() {
    await fetchQuote();
});

function modifyAuthor(author) {
    if (String(author).toLowerCase() === 'unknown author') {
        return 'Unknown';
    }
    return author;
}