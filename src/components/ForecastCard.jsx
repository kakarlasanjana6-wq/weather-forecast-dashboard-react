function ForecastCard({ item }) {
    const date = new Date(item.dt_txt);

    return (
        <div className="forecast-card">
            <h3>
                {date.toLocaleDateString("en-US", {
                    weekday: "short",
                })}
            </h3>

            <img
                src={`https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`}
                alt="forecast"
            />

            <h2>{Math.round(item.main.temp)}°C</h2>

            <p>{item.weather[0].main}</p>
        </div>
    );
}

export default ForecastCard;