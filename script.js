
const weatherSelect = document.getElementById("weatherSelect");

const weatherIcon = document.getElementById("weatherIcon");
const weatherName = document.getElementById("weatherName");
const weatherDescription = document.getElementById("weatherDescription");
const weatherDisplay = document.getElementById("weatherDisplay");

// Store weather conditions and details
const weatherData = {
    sunny: {
        icon: "☀️",
        name: "Sunny",
        description: "The weather is bright and sunny. Enjoy the sunshine!",
        background: "#fff3cd",
        pageBackground: "linear-gradient(135deg, #f6d365, #fda085)"
    },

    cloudy: {
        icon: "☁️",
        name: "Cloudy",
        description: "The sky is covered with clouds.",
        background: "#e2e8f0",
        pageBackground: "linear-gradient(135deg, #bdc3c7, #2c3e50)"
    },

    rainy: {
        icon: "🌧️",
        name: "Rainy",
        description: "Rain is falling. Don't forget your umbrella!",
        background: "#dbeafe",
        pageBackground: "linear-gradient(135deg, #89f7fe, #66a6ff)"
    },

    stormy: {
        icon: "⛈️",
        name: "Stormy",
        description: "Thunderstorms are expected. Stay safe indoors!",
        background: "#d1d5db",
        pageBackground: "linear-gradient(135deg, #606c88, #3f4c6b)"
    },

    snowy: {
        icon: "❄️",
        name: "Snowy",
        description: "It's snowing outside. Stay warm!",
        background: "#e0f2fe",
        pageBackground: "linear-gradient(135deg, #e6dada, #274046)"
    },

    windy: {
        icon: "💨",
        name: "Windy",
        description: "Strong winds are blowing. Hold on to your hat!",
        background: "#dcfce7",
        pageBackground: "linear-gradient(135deg, #a8edea, #fed6e3)"
    }
};

// Update display when a condition is selected
weatherSelect.addEventListener("change", function() {
    const selectedWeather = weatherSelect.value;

    if (selectedWeather === "") {
        weatherIcon.textContent = "🌈";
        weatherName.textContent = "Weather Condition";
        weatherDescription.textContent =
            "Select a condition from the dropdown.";

        weatherDisplay.style.background = "#f0f4ff";
        document.body.style.background =
            "linear-gradient(135deg, #74ebd5, #acb6e5)";

        return;
    }

    const weather = weatherData[selectedWeather];

    weatherIcon.textContent = weather.icon;
    weatherName.textContent = weather.name;
    weatherDescription.textContent = weather.description;

    weatherDisplay.style.background = weather.background;
    document.body.style.background = weather.pageBackground;
});
