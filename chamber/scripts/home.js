
/* =========================
   BUSINESS SPOTLIGHTS
========================= */

// Select the spotlight container
const spotlightContainer = document.querySelector('#spotlight-container');

// Fetch chamber members
async function getMembers() {
    try {
        const response = await fetch('data/members.json');

        if (response.ok) {
            const members = await response.json();

            // Filter Gold and Silver members
            const eligibleMembers = members.filter(
                member => member.membershipLevel === 2 ||
                    member.membershipLevel === 3
            );

            // Randomly shuffle eligible members
            const shuffledMembers = eligibleMembers.sort(
                () => Math.random() - 0.5
            );

            // Randomly select two or three members
            const numberOfMembers = Math.random() < 0.5 ? 2 : 3;

            const selectedMembers = shuffledMembers.slice(
                0,
                numberOfMembers
            );

            displaySpotlights(selectedMembers);

        } else {
            throw new Error('Could not fetch member data');
        }

    } catch (error) {
        console.error('Spotlight error:', error);

        spotlightContainer.textContent =
            'Business spotlights are currently unavailable.';
    }
}

// Display business spotlights
function displaySpotlights(members) {
    spotlightContainer.innerHTML = members.map(member => `
        <article class="spotlight-card">

            <img src="images/${member.image}"
                 alt="${member.name} logo"
                 loading="lazy">

            <h3>${member.name}</h3>

            <p>${member.description}</p>

            <p><strong>Phone:</strong> ${member.phone}</p>

            <p><strong>Address:</strong> ${member.address}</p>

            <p>
                <strong>Website:</strong>
                <a href="${member.website}" target="_blank"
                   rel="noopener noreferrer">
                    Visit Website
                </a>
            </p>

            <p>
                <strong>Membership:</strong>
                ${member.membershipLevel === 3 ? 'Gold' : 'Silver'}
            </p>

        </article>
    `).join('');
}


/* =========================
   CURRENT EVENTS
========================= */

// Select the events container
const eventsContainer = document.querySelector('#events-container');

// Get event data
async function getEvents() {
    try {
        const response = await fetch('data/events.json');

        if (response.ok) {
            const events = await response.json();
            displayEvents(events);
        } else {
            throw new Error('Could not fetch event data');
        }

    } catch (error) {
        console.error('Events error:', error);

        eventsContainer.textContent =
            'Event information is currently unavailable.';
    }
}

// Display events
function displayEvents(events) {

    eventsContainer.innerHTML = events.map(event => {

        // Format event date
        const eventDate = new Date(`${event.date}T12:00:00`);

        const formattedDate = eventDate.toLocaleDateString(
            'en-US',
            {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            }
        );

        return `
            <article class="event-card">

                <h3>${event.name}</h3>

                <p>
                    <strong>Date:</strong>
                    ${formattedDate}
                </p>

                <p>
                    <strong>Time:</strong>
                    ${event.time}
                </p>

                <p>
                    <strong>Location:</strong>
                    ${event.location}
                </p>

                <p>${event.description}</p>

            </article>
        `;

    }).join('');
}


/* =========================
   WEATHER
========================= */

// Select weather elements
const currentWeather = document.querySelector('#current-weather');
const weatherForecast = document.querySelector('#forecast-container');

// Lagos location
const latitude = 6.5244;
const longitude = 3.3792;

// OpenWeatherMap API key
const apiKey = '620afc259ef2c22d450137407cddbf49';

// API URLs
const currentWeatherURL =
    `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=metric&appid=${apiKey}`;

const forecastURL =
    `https://api.openweathermap.org/data/2.5/forecast?lat=${latitude}&lon=${longitude}&units=metric&appid=${apiKey}`;


// Get current weather data
async function getCurrentWeather() {
    try {
        const response = await fetch(currentWeatherURL);

        if (response.ok) {
            const data = await response.json();
            displayCurrentWeather(data);
        } else {
            throw new Error('Could not fetch current weather data');
        }

    } catch (error) {
        console.error('Current weather error:', error);

        currentWeather.textContent =
            'Weather information is currently unavailable.';
    }
}

// Display current weather
function displayCurrentWeather(data) {

    const iconCode = data.weather[0].icon;

    const iconURL =
        `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    currentWeather.innerHTML = `
        <img src="${iconURL}"
             alt="${data.weather[0].description}"
             class="weather-icon"
             width="100"
             height="100">

        <p>Temperature: ${data.main.temp.toFixed(1)}°C</p>

        <p>Conditions: ${data.weather[0].description}</p>
    `;
}


/* =========================
   THREE-DAY WEATHER FORECAST
========================= */

// Get weather forecast data
async function getWeatherForecast() {
    try {
        const response = await fetch(forecastURL);

        if (response.ok) {
            const data = await response.json();
            displayWeatherForecast(data);
        } else {
            throw new Error('Could not fetch weather forecast data');
        }

    } catch (error) {
        console.error('Weather forecast error:', error);

        weatherForecast.textContent =
            'Weather forecast is currently unavailable.';
    }
}

// Display three-day weather forecast
function displayWeatherForecast(data) {

    // Group forecast records by date
    const dailyForecasts = {};

    data.list.forEach(item => {

        const date = item.dt_txt.split(' ')[0];

        if (!dailyForecasts[date]) {
            dailyForecasts[date] = [];
        }

        dailyForecasts[date].push(item);
    });

    // Get the next three full forecast days
    const today = new Date().toLocaleDateString('en-CA');

    const forecastDays = Object.keys(dailyForecasts)
        .filter(date => date > today)
        .slice(0, 3);

    // Display forecast information
    weatherForecast.innerHTML = forecastDays.map(date => {

        const dayForecasts = dailyForecasts[date];

        // Calculate average temperature for the day
        const totalTemp = dayForecasts.reduce(
            (total, item) => total + item.main.temp,
            0
        );

        const averageTemp = totalTemp / dayForecasts.length;

        // Find forecast closest to midday
        const middayForecast = dayForecasts.reduce(
            (closest, item) => {
                const hour = new Date(item.dt_txt).getHours();

                const closestHour =
                    new Date(closest.dt_txt).getHours();

                return Math.abs(hour - 12) <
                    Math.abs(closestHour - 12)
                    ? item
                    : closest;
            }
        );

        // Get weather description and icon
        const description =
            middayForecast.weather[0].description;

        const iconCode =
            middayForecast.weather[0].icon;

        // OpenWeatherMap icon URL
        const iconURL =
            `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

        // Format the date
        const forecastDate = new Date(`${date}T12:00:00`);

        const dayName = forecastDate.toLocaleDateString(
            'en-US',
            { weekday: 'long' }
        );

        return `
            <article class="forecast-card">

                <h4>${dayName}</h4>

                <img src="${iconURL}"
                     alt="${description}"
                     class="forecast-icon"
                     width="80"
                     height="80"
                     loading="lazy">

                <p>Average Temperature:
                    ${averageTemp.toFixed(1)}°C
                </p>

                <p>Conditions: ${description}</p>

            </article>
        `;

    }).join('');
}


/* =========================
   CALL FUNCTIONS
========================= */

// Call business spotlight function
getMembers();

// Call events function
getEvents();

// Call current weather function
getCurrentWeather();

// Call three-day forecast function
getWeatherForecast();
