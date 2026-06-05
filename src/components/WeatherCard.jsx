function WeatherCard({ weather }) {

    if (!weather) return null;

    return (
        <div className="weather-card">

            <h2>
                {weather.name},
                {" "}
                {weather.sys.country}
            </h2>

            <img
                src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                alt="weather"
            />

            <h1>
                {Math.round(weather.main.temp)}°C
            </h1>

            <p>
                {weather.weather[0].description}
            </p>

            <div className="weather-details">

                <div>
                    <h4>Feels Like</h4>
                    <p>
                        {Math.round(
                            weather.main.feels_like
                        )}°C
                    </p>
                </div>

                <div>
                    <h4>Humidity</h4>
                    <p>
                        {weather.main.humidity}%
                    </p>
                </div>

                <div>
                    <h4>Wind</h4>
                    <p>
                        {weather.wind.speed} m/s
                    </p>
                </div>

                <div>
                    <h4>Pressure</h4>
                    <p>
                        {weather.main.pressure} hPa
                    </p>
                </div>

            </div>

        </div>
    );
}

export default WeatherCard;