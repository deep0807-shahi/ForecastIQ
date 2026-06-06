import pandas as pd
import numpy as np
import os

def generate_synthetic_data(num_samples=3650, output_file="synthetic_climate.csv"):
    """
    Generates 10 years of daily synthetic climate data for model training.
    """
    np.random.seed(42)
    dates = pd.date_range(start="2014-01-01", periods=num_samples, freq="D")
    
    # Base temperature with seasonal sine wave
    days_in_year = 365.25
    seasonality = np.sin(2 * np.pi * dates.dayofyear / days_in_year) * 15
    base_temp = 15 + seasonality
    
    # Add noise and a slight global warming trend (e.g., +1.5C over 10 years)
    trend = np.linspace(0, 1.5, num_samples)
    noise = np.random.normal(0, 3, num_samples)
    temp = base_temp + trend + noise
    
    # Humidity (inversely correlated with temp roughly)
    humidity = np.clip(80 - (temp * 1.2) + np.random.normal(0, 10, num_samples), 20, 100)
    
    # Rainfall (higher prob in certain humidity/temp ranges)
    rain_prob = np.clip((humidity - 50) / 50.0, 0, 1)
    rain = np.where(np.random.random(num_samples) < rain_prob, 
                    np.random.exponential(10, num_samples), 0)
                    
    # Wind speed
    wind = np.clip(np.random.normal(15, 8, num_samples), 0, 120)

    df = pd.DataFrame({
        "date": dates,
        "temperature": temp,
        "humidity": humidity,
        "rainfall": rain,
        "wind_speed": wind
    })
    
    os.makedirs(os.path.dirname(output_file), exist_ok=True)
    df.to_csv(output_file, index=False)
    print(f"Generated {num_samples} records to {output_file}")

if __name__ == "__main__":
    generate_synthetic_data(output_file="../datasets/synthetic_climate.csv")
