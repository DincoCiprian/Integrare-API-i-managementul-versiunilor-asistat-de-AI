document.getElementById('generate-fact').addEventListener('click', async function() {
    console.log('Initiating request for a random fact...');
    const errorMessage = document.getElementById('error-message');
    errorMessage.innerText = '';
    try {
        console.log('Sending request to API...');
        const response = await fetch('https://uselessfacts.jsph.pl/random.json?language=en');
        console.log('Response received from API');
        const data = await response.json();
        console.log('Data parsed:', data);
        document.getElementById('fact').innerText = data.text;
        console.log('Fact displayed in UI');
    } catch (error) {
        console.error('Error fetching fact:', error);
        errorMessage.innerText = 'Eșuat să obțin un fact. Te rog încearcă din nou.';
    }
});