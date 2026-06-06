import pandas as pd
import numpy as np
import tensorflow as tf
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import LSTM, Dense, Dropout
from sklearn.preprocessing import MinMaxScaler
import os

def build_and_train_model(data_path="../datasets/synthetic_climate.csv", model_save_path="temp_predictor.keras"):
    if not os.path.exists(data_path):
        print(f"Dataset not found at {data_path}. Run generate_data.py first.")
        return

    print("Loading data...")
    df = pd.read_csv(data_path)
    
    # We will predict temperature based on past temperature, humidity, rainfall, and wind
    features = ['temperature', 'humidity', 'rainfall', 'wind_speed']
    data = df[features].values
    
    scaler = MinMaxScaler(feature_range=(0, 1))
    scaled_data = scaler.fit_transform(data)
    
    # Create sequences
    sequence_length = 30 # Use past 30 days to predict next day
    X, y = [], []
    for i in range(sequence_length, len(scaled_data)):
        X.append(scaled_data[i-sequence_length:i])
        y.append(scaled_data[i, 0]) # Target is temperature
        
    X, y = np.array(X), np.array(y)
    
    # Split train/test (80/20)
    split = int(0.8 * len(X))
    X_train, X_test = X[:split], X[split:]
    y_train, y_test = y[:split], y[split:]
    
    print("Building LSTM Model...")
    model = Sequential([
        LSTM(50, return_sequences=True, input_shape=(X_train.shape[1], X_train.shape[2])),
        Dropout(0.2),
        LSTM(50, return_sequences=False),
        Dropout(0.2),
        Dense(25),
        Dense(1)
    ])
    
    model.compile(optimizer='adam', loss='mean_squared_error')
    
    print("Training Model (this may take a few minutes)...")
    # Using low epochs for rapid demonstration
    model.fit(X_train, y_train, batch_size=32, epochs=5, validation_data=(X_test, y_test))
    
    model.save(model_save_path)
    print(f"Model saved to {model_save_path}")
    
    # Save scaler params if needed for inference
    np.save("scaler_min.npy", scaler.data_min_)
    np.save("scaler_max.npy", scaler.data_max_)

if __name__ == "__main__":
    build_and_train_model()
