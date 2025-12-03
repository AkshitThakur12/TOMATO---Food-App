# 🍅 Tomato - Home Cook Dashboard

A full-stack food delivery platform connecting home chefs with customers and delivery partners.

## 🚀 Features

### For Chefs
- **Order Management**: Accept/decline incoming orders
- **Sales Analytics**: Track earnings and performance
- **AI Recipe Assistant**: Get recipe suggestions based on available ingredients
- **Customer Reviews**: View and respond to customer feedback

### For Delivery Partners
- **Order Pickup**: Accept available delivery orders
- **Live Tracking**: Real-time location tracking and navigation
- **Earnings Dashboard**: Track daily/weekly earnings
- **Chat Support**: AI-powered assistance for delivery issues

## 🏗️ Project Structure

```
├── frontend/          # React frontend application
│   ├── public/        # Static files
│   ├── src/          # React components and logic
│   └── package.json  # Frontend dependencies
├── backend/           # Node.js/Express backend API
│   ├── models/        # MongoDB schemas
│   ├── routes/        # API route handlers
│   ├── server.js      # Main server file
│   └── package.json   # Backend dependencies
├── shared/            # Shared types and constants
├── docs/              # API documentation
├── scripts/           # Setup and deployment scripts
└── README.md          # This file
```

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI framework
- **Tailwind CSS** - Styling (via CDN)
- **Lucide React** - Icons
- **React Hooks** - State management

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **CORS** - Cross-origin resource sharing

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- MongoDB (local or cloud)

### Installation

#### Option 1: Automated Setup (Recommended)
```bash
# On Windows
scripts/setup.bat

# On macOS/Linux
chmod +x scripts/setup.sh
./scripts/setup.sh
```

#### Option 2: Manual Setup
1. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

2. **Install Frontend Dependencies**
   ```bash
   cd frontend
   npm install
   ```

3. **Configure Environment**
   ```bash
   cd backend
   # Create .env file with your MongoDB connection string
   ```

### Running the Application

1. **Start Backend Server**
   ```bash
   cd backend
   npm start
   ```
   Backend will run on: `http://localhost:5000`

2. **Start Frontend Development Server**
   ```bash
   cd frontend
   npm start
   ```
   Frontend will run on: `http://localhost:3000`

## 📚 API Documentation

Complete API documentation is available in [`docs/API.md`](docs/API.md).

### Key Endpoints
- `GET /api/chef/orders` - Get chef's orders
- `POST /api/chef/orders/:id/accept` - Accept an order
- `GET /api/delivery/orders` - Get available deliveries
- `POST /api/ai/recipe` - Get recipe suggestions
- `POST /api/ai/chat` - AI chat support

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the `backend` directory:

```env
MONGO_URI=mongodb://localhost:27017/apnaChefDB
PORT=5000
NODE_ENV=development
JWT_SECRET=your_jwt_secret_here
```

### Database Setup
1. Install MongoDB locally or use MongoDB Atlas
2. Update `MONGO_URI` in your `.env` file
3. The application will automatically create collections

## 🎨 Customization

### Adding New Features
1. Create new routes in `backend/routes/`
2. Add corresponding models in `backend/models/`
3. Update frontend components in `frontend/src/`
4. Update shared types in `shared/types.js`

### Styling
The application uses Tailwind CSS. You can customize the design by:
- Modifying Tailwind classes in components
- Adding custom CSS in `frontend/src/`
- Updating the Tailwind configuration

## 🧪 Testing

```bash
# Test backend
cd backend
npm test

# Test frontend
cd frontend
npm test
```

## 📦 Deployment

### Backend Deployment
1. Set `NODE_ENV=production` in your environment
2. Configure your MongoDB connection string
3. Deploy to your preferred hosting service (Heroku, Vercel, etc.)

### Frontend Deployment
1. Build the production version:
   ```bash
   cd frontend
   npm run build
   ```
2. Deploy the `build` folder to your hosting service

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -m 'Add feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Check the [API Documentation](docs/API.md)
- Review the code comments
- Create an issue in the repository
