from typing import List, Dict

def generate_alerts(weather_data: Dict) -> List[Dict]:
    """
    Generates critical alerts based on weather data and AI predictions.
    """
    alerts = []
    
    if weather_data.get('windSpeed', 0) > 60:
        alerts.append({
            "type": "WARNING",
            "category": "STORM",
            "message": "High wind speeds detected. Potential for structural damage.",
            "severity": "HIGH"
        })
        
    if weather_data.get('aqi', 0) > 150:
         alerts.append({
            "type": "ALERT",
            "category": "AIR_QUALITY",
            "message": "Unhealthy air quality index. Sensitive groups should stay indoors.",
            "severity": "MEDIUM"
        })
        
    # Mock flood alert
    if weather_data.get('humidity', 0) > 95 and weather_data.get('condition') in ['Rain', 'Storm']:
        alerts.append({
            "type": "CRITICAL",
            "category": "FLOOD",
            "message": "Flash flood warning in low-lying areas.",
            "severity": "CRITICAL"
        })
        
    return alerts
