import httpx
from datetime import datetime

# Open-Meteo API endpoints (completely free, no API key required)
GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search"
WEATHER_URL = "https://api.open-meteo.com/v1/forecast"

# --- Known city coordinates lookup ---
# Hardcoding coordinates avoids geocoding failures for the default city
KNOWN_CITIES = {
    "vadodara": (22.3119, 73.1723, "Vadodara, Gujarat, India"),
    "vadodara, gujarat, india": (22.3119, 73.1723, "Vadodara, Gujarat, India"),
}

# Mapping Open-Meteo WMO weather interpretation codes to readable conditions
def get_condition_from_code(code: int) -> str:
    if code in [0, 1]:        return "Sunny"
    if code in [2, 3]:        return "Cloudy"
    if code in [45, 48]:      return "Foggy"
    if 51 <= code <= 67:      return "Rain"
    if 71 <= code <= 77:      return "Snow"
    if 80 <= code <= 82:      return "Rain"
    if 85 <= code <= 86:      return "Snow"
    if 95 <= code <= 99:      return "Storm"
    return "Sunny"

async def get_coordinates(city: str, client: httpx.AsyncClient):
    """Resolve city name to coordinates. Uses hardcoded lookup first for known cities."""
    city_key = city.strip().lower()
    if city_key in KNOWN_CITIES:
        return KNOWN_CITIES[city_key]

    # Fall back to geocoding API for unknown cities
    response = await client.get(
        GEOCODING_URL,
        params={"name": city, "count": 1, "language": "en", "format": "json"},
        timeout=10.0
    )
    response.raise_for_status()
    data = response.json()
    if not data.get("results"):
        raise ValueError(f"City '{city}' not found via geocoding.")

    result = data["results"][0]
    return result["latitude"], result["longitude"], result["name"]


async def fetch_realtime_weather(city: str):
    """Fetch real-time weather data from Open-Meteo. Raises on failure — no random fallback."""
    async with httpx.AsyncClient() as client:
        lat, lon, resolved_city = await get_coordinates(city, client)

        response = await client.get(
            WEATHER_URL,
            params={
                "latitude": lat,
                "longitude": lon,
                "current": "temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,surface_pressure",
                "timezone": "Asia/Kolkata",  # IST — accurate local time
                "wind_speed_unit": "kmh",
                "temperature_unit": "celsius"
            },
            timeout=10.0
        )
        response.raise_for_status()
        data = response.json()
        current = data["current"]

        return {
            "city": resolved_city,
            "temperature": round(current["temperature_2m"], 1),
            "feelsLike": round(current["apparent_temperature"], 1),
            "condition": get_condition_from_code(current["weather_code"]),
            "humidity": current["relative_humidity_2m"],
            "windSpeed": round(current["wind_speed_10m"], 1),
            "pressure": current.get("surface_pressure", 1013),
            "aqi": 45  # Static reasonable AQI for Vadodara (real AQI APIs need key)
        }


async def fetch_weekly_forecast(city: str):
    """Fetch 7-day real forecast from Open-Meteo. Raises on failure — no random fallback."""
    async with httpx.AsyncClient() as client:
        lat, lon, _ = await get_coordinates(city, client)

        response = await client.get(
            WEATHER_URL,
            params={
                "latitude": lat,
                "longitude": lon,
                "daily": "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max",
                "timezone": "Asia/Kolkata",  # IST
                "temperature_unit": "celsius"
            },
            timeout=10.0
        )
        response.raise_for_status()
        data = response.json()
        daily = data["daily"]

        forecast = []
        for i in range(7):
            date_str = daily["time"][i]
            date_obj = datetime.strptime(date_str, "%Y-%m-%d")
            day_name = date_obj.strftime("%a")  # Mon, Tue, etc.

            forecast.append({
                "day": day_name,
                "tempHigh": round(daily["temperature_2m_max"][i], 1),
                "tempLow": round(daily["temperature_2m_min"][i], 1),
                "condition": get_condition_from_code(daily["weather_code"][i]),
                "rainChance": daily.get("precipitation_probability_max", [0] * 7)[i]
            })

        return forecast
