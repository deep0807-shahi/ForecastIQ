from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import random
import httpx

# Import our custom modules
from database import connect_to_mongo, close_mongo_connection
from weather_fetch import fetch_realtime_weather, fetch_weekly_forecast, get_condition_from_code
from lstm_model import lstm_predictor
from climate_analysis import detect_anomalies, get_climate_trends
from alerts import generate_alerts

app = FastAPI(title="ForecastIQ API")

@app.on_event("startup")
async def startup_db_client():
    await connect_to_mongo()

@app.on_event("shutdown")
async def shutdown_db_client():
    await close_mongo_connection()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class CityQuery(BaseModel):
    city: str

@app.get("/")
def read_root():
    return {"message": "Welcome to ForecastIQ API"}

@app.get("/api/weather/realtime")
async def get_realtime_weather(city: str = "Vadodara"):
    try:
        data = await fetch_realtime_weather(city)
        return data
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/weather/forecast")
async def get_weekly_forecast(city: str = "Vadodara"):
    try:
        data = await fetch_weekly_forecast(city)
        return data
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/weather/prediction")
async def get_ai_prediction(city: str = "Vadodara"):
    try:
        current_data = await fetch_realtime_weather(city)
        temp_prediction = lstm_predictor.predict_temperature(current_data)
        rain_prediction = lstm_predictor.predict_rainfall(current_data)
        
        # Combine trends and alerts
        anomalies = detect_anomalies([current_data])
        alerts = generate_alerts(current_data)
        
        return {
            "city": current_data["city"],
            "current": current_data,
            "predictions": {
                "temperature": temp_prediction,
                "rainfall": rain_prediction
            },
            "anomalies": anomalies,
            "alerts": alerts
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/weather/by-coords")
async def get_weather_by_coords(lat: float, lon: float):
    """Fetch real-time weather for any lat/lon clicked on the map."""
    try:
        async with httpx.AsyncClient() as client:
            response = await client.get(
                "https://api.open-meteo.com/v1/forecast",
                params={
                    "latitude": lat,
                    "longitude": lon,
                    "current": "temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m",
                    "timezone": "auto",
                    "wind_speed_unit": "kmh",
                    "temperature_unit": "celsius"
                },
                timeout=10.0
            )
            response.raise_for_status()
            data = response.json()
            current = data["current"]

            # Reverse-geocode using Open-Meteo's free geocoding isn't available by coords,
            # so we return coords-based label + all weather fields
            return {
                "lat": round(lat, 4),
                "lon": round(lon, 4),
                "temperature": round(current["temperature_2m"], 1),
                "feelsLike": round(current["apparent_temperature"], 1),
                "humidity": current["relative_humidity_2m"],
                "windSpeed": round(current["wind_speed_10m"], 1),
                "condition": get_condition_from_code(current["weather_code"]),
                "timezone": data.get("timezone", "UTC")
            }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

MAP_CITIES = [
    {"name": "Vadodara", "lat": 22.3119, "lon": 73.1723},
    {"name": "Ahmedabad", "lat": 23.0225, "lon": 72.5714},
    {"name": "Surat", "lat": 21.1702, "lon": 72.8311},
    {"name": "Rajkot", "lat": 22.3039, "lon": 70.8022},
    {"name": "Mumbai", "lat": 19.0760, "lon": 72.8777},
    {"name": "Pune", "lat": 18.5204, "lon": 73.8567},
    {"name": "Indore", "lat": 22.7196, "lon": 75.8577},
    {"name": "Bhopal", "lat": 23.2599, "lon": 77.4126},
    {"name": "Jaipur", "lat": 26.9124, "lon": 75.7873},
    {"name": "Udaipur", "lat": 24.5854, "lon": 73.7125},
    {"name": "Gandhinagar", "lat": 23.2156, "lon": 72.6369},
    {"name": "Bhavnagar", "lat": 21.7645, "lon": 72.1519},
    {"name": "Jamnagar", "lat": 22.4707, "lon": 70.0577},
    {"name": "Bhuj", "lat": 23.2420, "lon": 69.6669},
    {"name": "Anand", "lat": 22.5645, "lon": 72.9289},
    {"name": "Nadiad", "lat": 22.6916, "lon": 72.8634},
    {"name": "Bharuch", "lat": 21.7051, "lon": 72.9959},
    {"name": "Valsad", "lat": 20.5993, "lon": 72.9342},
    {"name": "Godhra", "lat": 22.7758, "lon": 73.6143},
    {"name": "Delhi", "lat": 28.6139, "lon": 77.2090},
    {"name": "Bengaluru", "lat": 12.9716, "lon": 77.5946},
    {"name": "Chennai", "lat": 13.0827, "lon": 80.2707},
    {"name": "Kolkata", "lat": 22.5726, "lon": 88.3639},
    {"name": "Hyderabad", "lat": 17.3850, "lon": 78.4867},
    {"name": "Karachi", "lat": 24.8607, "lon": 67.0011},
]

@app.get("/api/weather/stations")
async def get_stations_weather():
    """Fetch current weather for all configured cities in a single batch call."""
    try:
        latitudes = [c["lat"] for c in MAP_CITIES]
        longitudes = [c["lon"] for c in MAP_CITIES]
        
        async with httpx.AsyncClient() as client:
            response = await client.get(
                "https://api.open-meteo.com/v1/forecast",
                params={
                    "latitude": latitudes,
                    "longitude": longitudes,
                    "current": "temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,wind_direction_10m",
                    "timezone": "auto",
                    "wind_speed_unit": "kmh",
                    "temperature_unit": "celsius"
                },
                timeout=12.0
            )
            response.raise_for_status()
            data = response.json()
            
            # If multiple coordinate sets are requested, Open-Meteo returns a list of result dicts
            results = []
            for i, item in enumerate(data):
                current = item["current"]
                city_info = MAP_CITIES[i]
                results.append({
                    "name": city_info["name"],
                    "lat": city_info["lat"],
                    "lon": city_info["lon"],
                    "temperature": round(current["temperature_2m"], 1),
                    "humidity": current["relative_humidity_2m"],
                    "windSpeed": round(current["wind_speed_10m"], 1),
                    "windDirection": current["wind_direction_10m"],
                    "condition": get_condition_from_code(current["weather_code"])
                })
            return results
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

