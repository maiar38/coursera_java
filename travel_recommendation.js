const btnSearch = document.getElementById('btnSearch');
const btnReset = document.getElementById('btnReset');
const resultContainer = document.getElementById('resultContainer');

// Task 6 & 7: Fetch data and Search Logic
function searchRecommendations() {
    const input = document.getElementById('searchInput').value.toLowerCase();
    resultContainer.innerHTML = ''; // Clear previous results

    fetch('travel_recommendation_api.json')
        .then(response => response.json())
        .then(data => {
            // Task 7: Keyword variations logic
            if (input.includes('beach')) {
                displayResults(data.beaches);
            } else if (input.includes('temple')) {
                displayResults(data.temples);
            } else if (input.includes('countr')) {
                // For countries, we display recommendations from the country objects
                const countryRecs = [];
                data.countries.forEach(country => {
                    country.cities.forEach(city => countryRecs.push(city));
                });
                displayResults(countryRecs);
            } else {
                resultContainer.innerHTML = '<p>No results found. Try "beach", "temple", or "country".</p>';
            }
        })
        .catch(error => console.error('Error fetching data:', error));
}

// Task 8: Displaying results in Grid
function displayResults(items) {
    items.forEach(item => {
        const div = document.createElement('div');
        div.classList.add('result-card');
        
        // Optional Task 10: Local Time (example for a specific zone)
        // In a real app, you'd map item.name to a timezone string
        
        div.innerHTML = `
            <img src="${item.imageUrl}" alt="${item.name}">
            <h3>${item.name}</h3>
            <p>${item.description}</p>
            <button class="visit-btn">Visit</button>
        `;
        resultContainer.appendChild(div);
    });
}

// Task 9: Reset logic
btnReset.addEventListener('click', () => {
    document.getElementById('searchInput').value = '';
    resultContainer.innerHTML = '';
});

btnSearch.addEventListener('click', searchRecommendations);