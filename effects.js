// Draws an animated weather background using the app's weather icon code (for example 10d or 01n).
// The last letter of the code means: d = day, n = night.
(function () {
  const weatherBackground = document.createElement("div");
  weatherBackground.id = "weather-background";
  document.body.prepend(weatherBackground);

  const weatherTypeByIconNumber = {
    "01": "clear",
    "02": "cloudy",
    "03": "cloudy",
    "04": "cloudy",
    "09": "rainy",
    10: "rainy",
    11: "thunderstorm",
    13: "snowy",
    50: "misty",
  };

  function getRandomNumber(minimum, maximum) {
    return Math.random() * (maximum - minimum) + minimum;
  }

  function addSceneElement(className, styles = {}) {
    const sceneElement = document.createElement("div");
    sceneElement.className = className;
    Object.assign(sceneElement.style, styles);
    weatherBackground.appendChild(sceneElement);
  }

  function addStars(starCount) {
    for (let starNumber = 0; starNumber < starCount; starNumber++) {
      addSceneElement("star", {
        left: getRandomNumber(0, 100) + "%",
        top: getRandomNumber(0, 100) + "%",
        animationDelay: getRandomNumber(0, 2) + "s",
      });
    }
  }

  function addClouds(cloudCount) {
    for (let cloudNumber = 0; cloudNumber < cloudCount; cloudNumber++) {
      addSceneElement("cloud", {
        top: getRandomNumber(5, 40) + "%",
        animationDuration: getRandomNumber(30, 60) + "s",
        animationDelay: -getRandomNumber(0, 40) + "s",
      });
    }
  }

  // Used for both raindrops and snowflakes
  function addFallingElements(
    className,
    elementCount,
    fastestSeconds,
    slowestSeconds,
  ) {
    for (let elementNumber = 0; elementNumber < elementCount; elementNumber++) {
      addSceneElement(className, {
        left: getRandomNumber(0, 105) + "%",
        animationDuration:
          getRandomNumber(fastestSeconds, slowestSeconds) + "s",
        animationDelay: -getRandomNumber(0, 10) + "s",
      });
    }
  }

  function showWeatherScene(iconCode) {
    const weatherType =
      weatherTypeByIconNumber[iconCode.slice(0, 2)] || "clear";
    const timeOfDay = iconCode.endsWith("n") ? "night" : "day";

    weatherBackground.className = `weather-${weatherType} time-${timeOfDay}`;
    weatherBackground.innerHTML = "";

    // CSS decides which of these are visible
    addSceneElement("sun");
    addSceneElement("moon");
    addStars(67);
    addClouds(7);

    if (weatherType === "rainy" || weatherType === "thunderstorm") {
      addFallingElements("raindrop", 120, 0.6, 1.2);
    } else if (weatherType === "snowy") {
      addFallingElements("snowflake", 80, 5, 10);
    }
  }

  window.showWeatherScene = showWeatherScene; // for testing from the browser console

  // When the app changes the weather icon, update the background too
  const weatherIcon = document.querySelector("[data-weathericon]");

  const weatherIconObserver = new MutationObserver(() => {
    const iconCodeMatch = weatherIcon.src.match(/(\d\d[dn])\.png/);
    if (iconCodeMatch) {
      showWeatherScene(iconCodeMatch[1]);
    }
  });

  weatherIconObserver.observe(weatherIcon, {
    attributes: true,
    attributeFilter: ["src"],
  });

  showWeatherScene("01d"); // default scene before any weather is loaded
})();
