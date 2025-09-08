import React, { useState } from "react";
import "./App.css";

const WEATHER_API = "http://api.weatherapi.com/v1/current.json?key=05d802627bf54f6aa44112730250609&q=";
const NEWS_API_KEY = "469c196b600242b8bc24d79a68fe9d80";

function App() {
  const [location, setLocation] = useState("");
  const [weather, setWeather] = useState(null);

  const [newsQuery, setNewsQuery] = useState("");
  const [news, setNews] = useState([]);

  // Fetch Weather
  const fetchWeather = async () => {
    if (!location) return;
    try {
      const res = await fetch(`${WEATHER_API}${location}&aqi=yes`);
      const data = await res.json();
      setWeather(data);
    } catch (err) {
      console.error("Weather fetch error:", err);
    }
  };

  // Fetch News
  const fetchNews = async () => {
    if (!newsQuery) return;
    try {
      const res = await fetch(
        `https://newsapi.org/v2/everything?q=${newsQuery}&apiKey=${NEWS_API_KEY}`
      );
      const data = await res.json();
      setNews(data.articles || []);
    } catch (err) {
      console.error("News fetch error:", err);
    }
  };

  return (
    <div className="app">
      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">🌎 InfoPortal</h2>
        <ul className="nav-links">
          <li><a href="#weather">Weather</a></li>
          <li><a href="#news">News</a></li>
        </ul>
      </nav>

      {/* Weather Section */}
      <section id="weather" className="weather-section">
        <h1>🌤 Check Weather</h1>
        <div className="input-group">
          <input
            type="text"
            placeholder="Enter location (e.g. India)"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
          <button onClick={fetchWeather}>Get Weather</button>
        </div>

        {weather && weather.current && (
          <div className="weather-card">
            <h2>{weather.location.name}, {weather.location.country}</h2>
            <p className="condition">{weather.current.condition.text}</p>
            <img src={weather.current.condition.icon} alt="icon" />
            <h3>{weather.current.temp_c}°C</h3>
            <div className="weather-details">
              <p>💧 Humidity: {weather.current.humidity}%</p>
              <p>🌬 Wind: {weather.current.wind_kph} kph</p>
            </div>
          </div>
        )}
      </section>

      {/* News Section */}
      <section id="news" className="news-section">
        <h1>📰 Latest News</h1>
        <div className="input-group">
          <input
            type="text"
            placeholder="Search news (e.g. Bitcoin, Sports)"
            value={newsQuery}
            onChange={(e) => setNewsQuery(e.target.value)}
          />
          <button onClick={fetchNews}>Get News</button>
        </div>

        <div className="news-list">
          {news.length > 0 ? (
            news.map((article, i) => (
              <div key={i} className="news-card">
                {article.urlToImage && (
                  <img src={article.urlToImage} alt="news" />
                )}
                <div className="news-content">
                  <h3>{article.title}</h3>
                  <p>{article.description}</p>
                  <a href={article.url} target="_blank" rel="noopener noreferrer">
                    Read more →
                  </a>
                </div>
              </div>
            ))
          ) : (
            <p className="no-news">No news available. Try searching something.</p>
          )}
        </div>
      </section>
    </div>
  );
}

export default App;
