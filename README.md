# Weather App

A responsive web-based weather application built using **HTML**, **CSS**, and **JavaScript**. This app allows users to enter a city name and retrieve the current weather conditions, including temperature, description, and a weather icon, using data from the **OpenWeatherMap API**.

## 📌 Features

- Search current weather by city name
- Displays:
  - Temperature (in Celsius)
  - Weather description (e.g., Clear, Rainy, Cloudy)
  - Weather icon representing conditions
- Responsive design for desktop and mobile
- Error handling for invalid locations or API issues


## 🎥 Project Demo

🎥 [Click here to watch the demo video](https://drive.google.com/file/d/1wCQMJE6ndwktAABYB7PE_AHTqi7kvfhd/view?usp=sharing)

---

## 🚀 Technologies Used

- **HTML** — App structure and layout
- **CSS** — Styling and responsive design
- **JavaScript** — Interactivity and API integration
- **OpenWeatherMap API** — Real-time weather data

## ⚙️ Setup Instructions

Follow these steps to set up and run the weather app locally:

1. **Clone or Download the Project**
   - Download the project files as a ZIP or clone the repository.

2. **Get an OpenWeatherMap API Key**
   - Sign up at [OpenWeatherMap](https://openweathermap.org/api) (free)
   - Go to your [API Keys page](https://home.openweathermap.org/api_keys)
   - Copy your generated API key

3. **Insert Your API Key**
   - Open the `Weather.js` file
   - Replace `'dea2e74fe2190bf2e4b8640d14aeb45d'` with your actual API key:
     ```javascript
     const API_KEY = 'dea2e74fe2190bf2e4b8640d14aeb45d';
     ```

4. **Run the App**
   - Open `Weather.html` in your web browser
   - Enter a city name and click "Get Weather" to see the weather data

## 📂 Project Structure

/weather-app
├── Weather.html # HTML structure
├── Weather.css # CSS styling
├── Weather.js # JavaScript functionality
└── README.md # Project documentation


## 🛠️ How It Works

- Users enter a city name and submit the form
- JavaScript fetches weather data from the OpenWeatherMap API
- The app displays temperature, description, and icon
- Errors (invalid city, API issues) are handled and shown to the user

## ❗ Notes

- An internet connection is required to fetch weather data.
- API usage is subject to OpenWeatherMap’s free tier limits.
- This project is for **educational purposes** and not for commercial deployment.



## 👨‍💻 Author

**[HITESH MATKAR]**  
Front-end Development Student

## 📃 License

This project is licensed for educational and personal use.
