const refreshButton = document.getElementById('refresh');
refreshButton.addEventListener('click', async function() {
    console.log('Refresh button clicked');
    refreshButton.disabled = true;
    refreshButton.textContent = 'Loading...';
    await fetchQuote();
    refreshButton.disabled = false;
    refreshButton.textContent = 'New Quote';
});

async function fetchQuote() {
}