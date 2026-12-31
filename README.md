<div align="center">

# 🌦️ Weather App

**Current weather for any city, with a background that changes with the sky.**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![OpenWeather](https://img.shields.io/badge/OpenWeather_API-EB6E4B?style=for-the-badge)

### 🔗 [Live Demo](https://weather-app-three-eta-60.vercel.app)

[Preview](#-preview) · [Features](#-features) · [How It Works](#-how-it-works) · [Getting Started](#️-getting-started) · [Roadmap](#-roadmap)

</div>

---

## 📖 Overview

A responsive weather app built with vanilla JavaScript, with no frameworks or build step. Search for a city or share your location to see the current conditions on an animated day or night background.

## 📸 Preview

### Grant Location Access
![Location Access](./location-access.png)

### Rainy Weather
![Rainy Weather](./rainy-weather.png)

### Night Weather
![Night Weather](./night-weather.png)

### Thunderstorm Weather
![Thunderstorm Weather](./thunderstorm-weather.png)

## ✨ Features

| Feature | Description |
|---|---|
| 🔍 City search | Look up weather for cities around the world |
| 📍 Current location | Uses the browser's Geolocation API |
| 🌡️ Weather details | Temperature, condition, wind speed, humidity and cloudiness |
| 🌗 Day and night | Sun by day, moon and stars by night |
| 🌧️ Animated effects | Clouds, rain, snow and lightning |
| 📱 Responsive | Layout adapts to desktop and mobile |
| ♿ Reduced motion | Background animations stop if your device asks for it |

## 🔄 How It Works

```mermaid
flowchart LR
    S[Type a city name] --> Q[Request by city name]
    L[Allow location access] --> G[Geolocation API gives coordinates]
    G --> R[Request by latitude and longitude]
    Q --> B[OpenWeather API]
    R --> B
    B --> C[index.js shows the data]
    C --> D[Weather icon changes]
    D --> E[MutationObserver in effects.js]
    E --> F[Animated background updates]
```

## ⚙️ Getting Started

### Prerequisites

- A modern web browser
- A free [OpenWeather](https://openweathermap.org/api) API key

### Installation

```bash
git clone https://github.com/vikassolanki67/weather-app.git
cd weather-app
```

1. In `index.js`, replace `YOUR_API_KEY` with your key.
2. Open `index.html` in your browser, or use the VS Code Live Server extension.

> [!IMPORTANT]
> Never commit your real API key. A new key can take up to 2 hours to become active.

## 📁 Project Structure

```
weather-app/
├── index.html      # Page structure
├── styles.css      # App styles
├── index.js        # API calls and app logic
├── effects.css     # Background and card styles
├── effects.js      # Animated weather background
└── assets/         # Icons and images
```

## 🧠 What I Learned

- Fetching API data with `async/await`
- Using the Geolocation API and `sessionStorage`
- Watching page changes with `MutationObserver`
- Creating animations with CSS `@keyframes`

## 🚀 Roadmap

- [ ] 5-day forecast
- [ ] °C / °F toggle
- [ ] Recent searches
- [ ] Working retry button and clearer error messages
- [ ] Serverless proxy to keep the API key private

## 👨‍💻 Author

**Vikas Solanki** · [GitHub](https://github.com/vikassolanki67)

---

<div align="center">

⭐ If you like this project, consider giving it a star!

</div>
