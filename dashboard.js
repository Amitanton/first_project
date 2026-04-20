// Top 15 most populous cities in the world
const cities = [
    { rank: 1, name: "Tokyo", country: "Japan", population: 37400068, lat: 35.6762, lng: 139.6503 },
    { rank: 2, name: "Delhi", country: "India", population: 31181376, lat: 28.7041, lng: 77.1025 },
    { rank: 3, name: "Shanghai", country: "China", population: 27795702, lat: 31.2304, lng: 121.4737 },
    { rank: 4, name: "São Paulo", country: "Brazil", population: 22429800, lat: -23.5505, lng: -46.6333 },
    { rank: 5, name: "Mexico City", country: "Mexico", population: 21918936, lat: 19.4326, lng: -99.1332 },
    { rank: 6, name: "Cairo", country: "Egypt", population: 21322750, lat: 30.0444, lng: 31.2357 },
    { rank: 7, name: "Mumbai", country: "India", population: 20961472, lat: 19.0760, lng: 72.8777 },
    { rank: 8, name: "Beijing", country: "China", population: 20896820, lat: 39.9042, lng: 116.4074 },
    { rank: 9, name: "Dhaka", country: "Bangladesh", population: 20283552, lat: 23.8103, lng: 90.4125 },
    { rank: 10, name: "Osaka", country: "Japan", population: 19165340, lat: 34.6937, lng: 135.5023 },
    { rank: 11, name: "New York", country: "United States", population: 18804000, lat: 40.7128, lng: -74.0060 },
    { rank: 12, name: "Karachi", country: "Pakistan", population: 16459472, lat: 24.8607, lng: 67.0011 },
    { rank: 13, name: "Buenos Aires", country: "Argentina", population: 15153729, lat: -34.6037, lng: -58.3816 },
    { rank: 14, name: "Istanbul", country: "Turkey", population: 15415197, lat: 41.0082, lng: 28.9784 },
    { rank: 15, name: "Kolkata", country: "India", population: 14974073, lat: 22.5726, lng: 88.3639 }
];

// Initialize the map
const map = L.map('map').setView([20, 0], 2);

// Add OpenStreetMap tiles with a dark theme
L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
    subdomains: 'abcd',
    maxZoom: 19
}).addTo(map);

// Store markers for reference
const markers = {};

// Create custom marker icon
const createMarkerIcon = (rank) => {
    return L.divIcon({
        className: 'custom-marker',
        html: `<div style="
            background: #e94560;
            color: white;
            border-radius: 50%;
            width: 30px;
            height: 30px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
            font-size: 14px;
            border: 3px solid white;
            box-shadow: 0 3px 10px rgba(0,0,0,0.3);
        ">${rank}</div>`,
        iconSize: [30, 30],
        iconAnchor: [15, 15]
    });
};

// Format population number
const formatPopulation = (num) => {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(2) + 'M';
    }
    return num.toLocaleString();
};

// Render cities list
const renderCitiesList = () => {
    const citiesList = document.getElementById('cities-list');
    citiesList.innerHTML = '';

    cities.forEach(city => {
        const cityItem = document.createElement('div');
        cityItem.className = 'city-item';
        cityItem.dataset.rank = city.rank;
        cityItem.innerHTML = `
            <div class="city-name">
                <span class="city-rank">#${city.rank}</span>
                ${city.name}
            </div>
            <div class="city-country">${city.country}</div>
            <div class="city-population">👥 ${formatPopulation(city.population)}</div>
        `;

        cityItem.addEventListener('click', () => {
            // Remove active class from all items
            document.querySelectorAll('.city-item').forEach(item => {
                item.classList.remove('active');
            });
            
            // Add active class to clicked item
            cityItem.classList.add('active');
            
            // Fly to city on map
            map.flyTo([city.lat, city.lng], 10, {
                duration: 1.5
            });
            
            // Open popup for the city
            if (markers[city.rank]) {
                markers[city.rank].openPopup();
            }
        });

        citiesList.appendChild(cityItem);
    });
};

// Add markers to map
const addMarkers = () => {
    cities.forEach(city => {
        const marker = L.marker([city.lat, city.lng], {
            icon: createMarkerIcon(city.rank)
        }).addTo(map);

        marker.bindPopup(`
            <div style="min-width: 200px;">
                <h3 style="color: #e94560; margin-bottom: 8px;">#${city.rank} ${city.name}</h3>
                <p style="margin: 5px 0;"><strong>Country:</strong> ${city.country}</p>
                <p style="margin: 5px 0;"><strong>Population:</strong> ${city.population.toLocaleString()}</p>
                <p style="margin: 5px 0;"><strong>Coordinates:</strong> ${city.lat.toFixed(4)}, ${city.lng.toFixed(4)}</p>
            </div>
        `);

        markers[city.rank] = marker;
    });
};

// Calculate and display statistics
const calculateStats = () => {
    const totalPopulation = cities.reduce((sum, city) => sum + city.population, 0);
    const avgPopulation = Math.round(totalPopulation / cities.length);
    const uniqueCountries = new Set(cities.map(city => city.country)).size;

    document.getElementById('total-population').textContent = formatPopulation(totalPopulation);
    document.getElementById('avg-population').textContent = formatPopulation(avgPopulation);
    document.getElementById('countries-count').textContent = uniqueCountries;
};

// Initialize dashboard
const initDashboard = () => {
    renderCitiesList();
    addMarkers();
    calculateStats();
};

// Run initialization when DOM is loaded
document.addEventListener('DOMContentLoaded', initDashboard);
