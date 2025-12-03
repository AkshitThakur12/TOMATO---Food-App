@echo off
echo 🍅 Setting up Tomato - Home Cook Dashboard
echo ==========================================

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js first.
    pause
    exit /b 1
)

REM Check if npm is installed
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ npm is not installed. Please install npm first.
    pause
    exit /b 1
)

echo ✅ Node.js and npm are installed

REM Install backend dependencies
echo 📦 Installing backend dependencies...
cd backend
call npm install
if %errorlevel% neq 0 (
    echo ❌ Failed to install backend dependencies
    pause
    exit /b 1
)
echo ✅ Backend dependencies installed

REM Install frontend dependencies
echo 📦 Installing frontend dependencies...
cd ..\frontend
call npm install
if %errorlevel% neq 0 (
    echo ❌ Failed to install frontend dependencies
    pause
    exit /b 1
)
echo ✅ Frontend dependencies installed

REM Create .env file for backend
echo 🔧 Setting up environment variables...
cd ..\backend
if not exist .env (
    echo Creating .env file template...
    echo MONGO_URI=mongodb://localhost:27017/apnaChefDB > .env
    echo PORT=5000 >> .env
    echo NODE_ENV=development >> .env
    echo JWT_SECRET=your_jwt_secret_here >> .env
    echo ✅ Created .env file template
) else (
    echo ℹ️  .env file already exists
)

echo.
echo 🎉 Setup completed successfully!
echo.
echo To start the application:
echo 1. Start the backend: cd backend ^&^& npm start
echo 2. Start the frontend: cd frontend ^&^& npm start
echo.
echo Backend will run on: http://localhost:5000
echo Frontend will run on: http://localhost:3000
echo.
echo Don't forget to:
echo - Set up MongoDB database
echo - Configure your .env file with proper values
pause


















