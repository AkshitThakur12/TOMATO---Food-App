# MongoDB Setup Guide

## Option 1: MongoDB Atlas (Cloud Database) - Recommended

1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas) and create a free account
2. Create a new cluster (free tier)
3. Set up database access (create a user)
4. Set up network access (allow all IPs: 0.0.0.0/0)
5. Get your connection string
6. Update the .env file in the backend folder:

```env
MONGO_URI=mongodb+srv://yourusername:yourpassword@cluster0.xxxxx.mongodb.net/tomatoDB?retryWrites=true&w=majority
```

## Option 2: Local MongoDB

1. Download and install MongoDB Community Server from [mongodb.com](https://www.mongodb.com/try/download/community)
2. Start MongoDB service
3. The current .env file should work with local MongoDB

## Option 3: Use SQLite (Temporary Solution)

If you want to test the login without setting up MongoDB, I can modify the backend to use SQLite instead.

## Current Issue

The login is failing because:
1. MongoDB is not running locally
2. The backend can't connect to the database
3. User registration and login require database access

## Quick Test

To test if the backend is working without database:
1. The backend server is running on port 5000 ✅
2. The frontend is running on port 3000 ✅
3. The proxy configuration is correct ✅
4. The issue is database connection ❌

## Next Steps

1. Set up MongoDB Atlas (easiest)
2. Or install MongoDB locally
3. Or I can modify the code to use a different database


