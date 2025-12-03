# Leaflet.js Integration for Tomato App

This document explains how Leaflet.js has been integrated into the Tomato app for map functionality.

## Overview

The app now includes three main map components built with Leaflet.js:

1. **DeliveryMap** - Basic delivery route visualization
2. **LiveTrackingMap** - Advanced delivery tracking with real-time updates
3. **ChefLocationMap** - Restaurant location display for chefs

## Features

### DeliveryMap Component
- Shows pickup and delivery locations
- Displays route between locations
- Current location tracking
- Responsive design

### LiveTrackingMap Component
- Real-time delivery tracking
- Interactive markers with popups
- Route visualization with distance calculation
- Start/stop tracking functionality
- Integration with external mapping services
- Copy address functionality

### ChefLocationMap Component
- Restaurant location display
- Interactive marker with restaurant details
- Responsive map container

## Technical Implementation

### Dependencies
```json
{
  "leaflet": "^1.9.4",
  "react-leaflet": "^4.2.1"
}
```

### Key Features
- **OpenStreetMap Integration**: Uses free OpenStreetMap tiles
- **Geolocation API**: Browser-based location services
- **Custom Markers**: Different icons for different location types
- **Route Visualization**: Straight-line routes (can be enhanced with routing services)
- **Responsive Design**: Mobile-friendly map containers

### Map Configuration
- **Default Center**: Chandigarh, India (30.7333, 76.7794)
- **Default Zoom**: 12 (city level)
- **Tile Provider**: OpenStreetMap
- **Attribution**: Proper OpenStreetMap attribution

## Usage Examples

### Basic Map Integration
```jsx
import DeliveryMap from './components/DeliveryMap';

<DeliveryMap 
  pickupLocation={{ lat: 30.7333, lng: 76.7794, address: "Pickup Address" }}
  deliveryLocation={{ lat: 30.7233, lng: 76.7894, address: "Delivery Address" }}
  height="400px"
/>
```

### Live Tracking
```jsx
import LiveTrackingMap from './components/LiveTrackingMap';

<LiveTrackingMap 
  activeDelivery={deliveryData}
  onLocationUpdate={handleLocationUpdate}
/>
```

### Restaurant Location
```jsx
import ChefLocationMap from './components/ChefLocationMap';

<ChefLocationMap 
  restaurantLocation={{
    name: "Restaurant Name",
    address: "Full Address",
    phone: "+91 12345 67890",
    lat: 30.7333,
    lng: 76.7794
  }}
/>
```

## Customization

### Styling
- Custom CSS in `MapStyles.css`
- Responsive design breakpoints
- Custom marker animations
- Enhanced popup styling

### Map Options
- Tile layers can be changed
- Marker icons can be customized
- Route styling can be modified
- Popup content can be enhanced

## Future Enhancements

### Routing Service Integration
- Google Maps Directions API
- Mapbox Directions API
- OpenRouteService integration

### Real-time Features
- WebSocket integration for live updates
- GPS tracking from mobile devices
- Traffic data integration

### Advanced Features
- Geofencing for delivery zones
- Multi-stop route optimization
- ETA calculations with traffic
- Offline map support

## Browser Compatibility

- **Modern Browsers**: Full support
- **Mobile Browsers**: Responsive design
- **Geolocation**: Requires HTTPS in production
- **Fallbacks**: Graceful degradation for unsupported features

## Performance Considerations

- Maps are lazy-loaded
- Markers are efficiently managed
- Cleanup on component unmount
- Optimized re-renders

## Security Notes

- OpenStreetMap tiles are loaded over HTTPS
- Geolocation requires user permission
- No sensitive data in map markers
- Proper attribution compliance

## Troubleshooting

### Common Issues
1. **Map not loading**: Check internet connection
2. **Location not working**: Ensure HTTPS and permissions
3. **Markers not showing**: Verify coordinate data
4. **Styling issues**: Check CSS import

### Debug Mode
Enable console logging for debugging:
```javascript
console.log('Map instance:', mapInstanceRef.current);
console.log('Markers:', markersRef.current);
```

## Support

For issues or questions about the Leaflet.js integration:
1. Check the Leaflet.js documentation
2. Review the component source code
3. Check browser console for errors
4. Verify all dependencies are installed

