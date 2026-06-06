from motor.motor_asyncio import AsyncIOMotorClient
import os

# Default to local MongoDB, override with env var
MONGO_URL = os.getenv("MONGO_URL", "mongodb://localhost:27017")

client = None
db = None

async def connect_to_mongo():
    global client, db
    try:
        client = AsyncIOMotorClient(MONGO_URL)
        db = client.forecastiq
        print(f"Connected to MongoDB at {MONGO_URL}")
    except Exception as e:
        print(f"Failed to connect to MongoDB: {e}")

async def close_mongo_connection():
    global client
    if client:
        client.close()
        print("Closed MongoDB connection")
