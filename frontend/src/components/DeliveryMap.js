import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default markers in Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const DeliveryMap = ({ 
  deliveryLocation = null, 
  pickupLocation = null, 
  currentLocation = null,
  height = "400px",
  showRoute = true 
}) => {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersRef = useRef([]);
  const routeRef = useRef(null);

  useEffect(() => {
    if (!mapRef.current) return;

    // Initialize map centered on a default location (Chandigarh area)
    const map = L.map(mapRef.current).setView([30.7333, 76.7794], 12);
    mapInstanceRef.current = map;

    // Add OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors'
    }).addTo(map);

    // Cleanup function
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
      }
    };
  }, []);

  useEffect(() => {
    if (!mapInstanceRef.current) return;

    // Clear existing markers and route
    markersRef.current.forEach(marker => marker.remove());
    markersRef.current = [];
    if (routeRef.current) {
      routeRef.current.remove();
      routeRef.current = null;
    }

    const map = mapInstanceRef.current;
    const bounds = L.latLngBounds();

    // Add pickup location marker
    if (pickupLocation) {
      const pickupMarker = L.marker([pickupLocation.lat, pickupLocation.lng])
        .addTo(map)
        .bindPopup('<b>Pickup Location</b><br>' + pickupLocation.address);
      
      markersRef.current.push(pickupMarker);
      bounds.extend([pickupLocation.lat, pickupLocation.lng]);
    }

    // Add delivery location marker
    if (deliveryLocation) {
      const deliveryMarker = L.marker([deliveryLocation.lat, deliveryLocation.lng])
        .addTo(map)
        .bindPopup('<b>Delivery Location</b><br>' + deliveryLocation.address);
      
      markersRef.current.push(deliveryMarker);
      bounds.extend([deliveryLocation.lat, deliveryLocation.lng]);
    }

    // Add current location marker (if available)
    if (currentLocation) {
      const currentMarker = L.marker([currentLocation.lat, currentLocation.lng])
        .addTo(map)
        .bindPopup('<b>Your Current Location</b>');
      
      // Use a different icon for current location
      currentMarker.setIcon(L.divIcon({
        className: 'current-location-marker',
        html: '<div style="background-color: #3B82F6; width: 20px; height: 20px; border-radius: 50%; border: 3px solid white; box-shadow: 0 0 10px rgba(0,0,0,0.3);"></div>',
        iconSize: [20, 20],
        iconAnchor: [10, 10]
      }));
      
      markersRef.current.push(currentMarker);
      bounds.extend([currentLocation.lat, currentLocation.lng]);
    }

    // Draw route if both locations are available and showRoute is true
    if (showRoute && pickupLocation && deliveryLocation) {
      // Simple straight line route (in production, you'd use a routing service)
      const route = L.polyline([
        [pickupLocation.lat, pickupLocation.lng],
        [deliveryLocation.lat, deliveryLocation.lng]
      ], {
        color: '#3B82F6',
        weight: 4,
        opacity: 0.7,
        dashArray: '10, 10'
      }).addTo(map);
      
      routeRef.current = route;
      bounds.extend([pickupLocation.lat, pickupLocation.lng]);
      bounds.extend([deliveryLocation.lat, deliveryLocation.lng]);
    }

    // Fit map to show all markers
    if (!bounds.isEmpty()) {
      map.fitBounds(bounds, { padding: [20, 20] });
    }

  }, [pickupLocation, deliveryLocation, currentLocation, showRoute]);

  // Function to get current location
  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          // You can update the currentLocation state here if needed
          console.log('Current location:', { lat: latitude, lng: longitude });
        },
        (error) => {
          console.error('Error getting location:', error);
        }
      );
    }
  };

  return (
    <div className="delivery-map-container">
      <div className="mb-4 flex justify-between items-center">
        <h4 className="text-lg font-semibold text-gray-800">Delivery Route</h4>
        <button
          onClick={getCurrentLocation}
          className="px-3 py-1 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 transition-colors"
        >
          Get My Location
        </button>
      </div>
      <div 
        ref={mapRef} 
        style={{ height, width: '100%' }}
        className="rounded-lg border border-gray-300"
      />
    </div>
  );
};

export default DeliveryMap;

