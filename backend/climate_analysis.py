def detect_anomalies(data_sequence):
    """
    Detects climate anomalies based on standard deviation thresholds.
    """
    anomalies = []
    # Simplified logic
    for data in data_sequence:
        if data.get('temperature', 0) > 40:
            anomalies.append(f"Extreme Heat Detected: {data.get('temperature')}C")
        if data.get('windSpeed', 0) > 80:
            anomalies.append(f"Hurricane Force Winds: {data.get('windSpeed')}km/h")
            
    return anomalies

def get_climate_trends():
    """
    Returns long-term climate trend analysis.
    """
    return {
        "global_temp_anomaly": "+1.2C",
        "sea_level_rise_rate": "3.4mm/yr",
        "co2_ppm": 419,
        "trend_summary": "Accelerated warming pattern observed in northern hemisphere."
    }
