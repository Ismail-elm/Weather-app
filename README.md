# 🌤️ Modern Weather App

<div align="center">
  
  ![Weather App Banner](https://img.shields.io/badge/Weather-App-667eea?style=for-the-badge&logo=weather&logoColor=white)
  [![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
  [![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
  [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
  [![OpenWeather API](https://img.shields.io/badge/OpenWeather-API-orange?style=for-the-badge&logo=openweathermap&logoColor=white)](https://openweathermap.org/api)

  **A sleek, modern weather application with stunning animations and real-time data**

</div>

---

## ✨ Features

### 🎨 **Beautiful Modern UI**
- **Glassmorphism Design** - Elegant frosted glass effects with vibrant purple gradients
- **Smooth Animations** - Delightful hover effects and transitions throughout
- **Responsive Layout** - Perfectly adapts to desktop, tablet, and mobile screens
- **Animated Weather Icons** - Stunning SVG icons from [Meteocons](https://github.com/basmilius/weather-icons) by Basmilius

### 📊 **Comprehensive Weather Data**
- **Current Weather** - Real-time temperature, conditions, and location
- **24-Hour Forecast** - Hourly predictions for the next day (8 intervals)
- **5-Day Forecast** - Extended outlook with accurate min/max temperatures
- **Air Conditions** - Wind speed, wind direction, humidity, and atmospheric pressure

### 🚀 **User Experience**
- **Auto-load** - Displays Paris weather on page load (no empty screens!)
- **Quick Search** - Instant city search with Enter key support
- **Error Handling** - Clear, user-friendly error messages
- **Loading States** - Animated loading indicators


---

## 🛠️ Installation

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- An OpenWeatherMap API key 

### Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/weather-app.git
   cd weather-app
   ```

2. **Add your API key**
   
   Open `script.js` and replace the API key:
   ```javascript
   const API_KEY = "YOUR_API_KEY_HERE";
   ```

3. **Launch the app**
   
   Simply open `index.html` in your browser, or use a local server:
   ```bash
   # Using Python 3
   python -m http.server 8000
   
   # Using Node.js
   npx serve
   ```

4. **Enjoy!** 🎉

---

## 📖 Usage

### Search for a City
1. Type any city name in the search bar
2. Press **Enter** or click the **Search** button
3. Watch the weather data load instantly!

### Navigation
- **Scroll horizontally** through the 24-hour forecast
- **Hover** over any element to see smooth animations
- The app automatically loads Paris weather on startup

---

## 🔌 API

This project uses the **OpenWeatherMap API** to fetch real-time weather data.

### Endpoints Used
- `weather` - Current weather data
- `forecast` - 5-day / 3-hour forecast

### Data Retrieved
- Temperature (current, min, max)
- Weather conditions & descriptions
- Wind speed & direction
- Humidity & pressure
- Weather icons

### API Rate Limits
The free tier allows:
- 60 calls/minute
- 1,000,000 calls/month

---

## 🎨 Design Choices

### Color Palette
```css
Primary Gradient: #667eea → #764ba2 (Purple Dreams)
Text Dark: #2d3748
Text Light: #718096
Background: rgba(255, 255, 255, 0.95)
Accent: rgba(102, 126, 234, 0.x)
```

### Icons
- **Source**: [Meteocons by Basmilius](https://github.com/basmilius/weather-icons)
- **Style**: Filled, animated SVG

---

## 🏗️ Project Structure

```
weather-app/
│
├── index.html          # Main HTML structure
├── styles.css          # All styling & animations
├── script.js           # Weather data fetching & UI logic
└── README.md           # This file
```

### Key Components

**HTML (`index.html`)**
- Semantic structure with clear sections
- Template elements for dynamic content
- Accessibility-friendly markup

**CSS (`styles.css`)**
- Modern CSS3 features (Grid, Flexbox, Custom Properties)
- Smooth animations and transitions
- Mobile-first responsive design
- Custom scrollbar styling

**JavaScript (`script.js`)**
- Async/await for API calls
- Dynamic DOM manipulation
- Icon mapping system
- Error handling & validation
- Auto-load functionality

---

## 🚀 Features Breakdown

### Current Weather Display
```javascript
✓ City name & country code
✓ Current date & time
✓ Large animated weather icon
✓ Temperature in Celsius
✓ Real-time updates
```

### 24-Hour Forecast
```javascript
✓ 8 time intervals (3-hour steps)
✓ Date & time stamps
✓ Temperature for each interval
✓ Corresponding weather icons
✓ Horizontal scrolling
```

### 5-Day Forecast
```javascript
✓ Accurate daily min/max temps
✓ Most frequent weather condition
✓ Day of the week
✓ Weather description
✓ Animated icons
```

### Air Conditions Panel
```javascript
✓ Wind Speed (m/s)
✓ Wind Direction (degrees)
✓ Humidity (%)
✓ Atmospheric Pressure (hPa)
```

---

## 🎯 Future Enhancements

- [ ] 🌍 Geolocation support (auto-detect user location)
- [ ] 🌓 Dark/Light theme toggle
- [ ] 📍 Favorite cities list
- [ ] 🌡️ Fahrenheit/Celsius toggle
- [ ] 📊 Weather charts & graphs
- [ ] 🔔 Severe weather alerts
- [ ] 💾 Local storage for preferences
- [ ] 🗺️ Interactive weather map

---

</div>
