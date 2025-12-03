# Setting Up Leaflet.js for Tomato App

## Current Status
The app is currently using a simplified map component (`SimpleMap`) that displays placeholder content. To enable full map functionality, you need to install the Leaflet.js dependencies.

## Step 1: Install Dependencies

When you have access to npm, run these commands in the `frontend` directory:

```bash
cd frontend
npm install leaflet react-leaflet
```

## Step 2: Enable Full Map Components

After installing the dependencies, you can switch from `SimpleMap` to the full Leaflet.js components:

### In `App.js`, change the import from:
```javascript
import SimpleMap from './components/SimpleMap';
```

### To:
```javascript
import LiveTrackingMap from './components/LiveTrackingMap';
import ChefLocationMap from './components/ChefLocationMap';
import './components/MapStyles.css';
```

### Update the LiveTracking component:
```javascript
const LiveTracking = () => {
    const [activeDelivery, setActiveDelivery] = useState(mockDeliveries[0]);
    
    const handleLocationUpdate = (location) => {
        console.log('Location updated:', location);
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                <Map className="mr-2 text-indigo-500"/> Live Tracking & Navigation
            </h3>
            <LiveTrackingMap 
                activeDelivery={activeDelivery}
                onLocationUpdate={handleLocationUpdate}
            />
        </div>
    );
};
```

### Update the ChefDashboard restaurant location:
```javascript
<ChefLocationMap restaurantLocation={restaurantLocation} />
```

## Step 3: Verify Installation

After making these changes, the app should display:
- Interactive maps with OpenStreetMap tiles
- Real-time location tracking
- Route visualization between pickup and delivery points
- Interactive markers with popups

## Troubleshooting

### If you get "module not found" errors:
1. Make sure you're in the `frontend` directory
2. Run `npm install` to install all dependencies
3. Check that `leaflet` and `react-leaflet` are in your `package.json`
4. Restart your development server

### If maps don't load:
1. Check your internet connection (maps require OpenStreetMap tiles)
2. Ensure HTTPS is enabled (required for geolocation)
3. Check browser console for errors

## Alternative: Use CDN (Not Recommended for Production)

If you can't install via npm, you can temporarily use CDN links by adding these to your `public/index.html`:

```html
<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
```

However, this approach is not recommended for production applications.

## Current Working Components

- ✅ `SimpleMap` - Placeholder map component (works without dependencies)
- ✅ Basic app structure and navigation
- ✅ Chef and delivery dashboards
- ✅ Order management
- ✅ AI chat functionality

## Components Ready for Leaflet.js

- 🔄 `DeliveryMap` - Basic delivery route visualization
- 🔄 `LiveTrackingMap` - Advanced delivery tracking
- 🔄 `ChefLocationMap` - Restaurant location display
- 🔄 `MapDemo` - Demo page showcasing all map features

## Next Steps

1. Install Leaflet.js dependencies when possible
2. Switch from `SimpleMap` to full map components
3. Test map functionality
4. Customize map styling and features as needed


