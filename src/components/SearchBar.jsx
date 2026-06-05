function SearchBar({
    city,
    setCity,
    getWeather,
    getCurrentLocation
}) {
    return (
        <div className="search-container">

            <input
                type="text"
                placeholder="Enter City Name"
                value={city}
                onChange={(e) => setCity(e.target.value)}
            />

            <button onClick={() => getWeather(city)}>
                Search
            </button>

            <button onClick={getCurrentLocation}>
                📍 My Location
            </button>

        </div>
    );
}

export default SearchBar;