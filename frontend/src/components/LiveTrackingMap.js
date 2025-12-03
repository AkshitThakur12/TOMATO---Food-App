import React, { useState, useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default markers in Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const LiveTrackingMap = ({ 
  activeDelivery = null,
  onLocationUpdate = null 
}) => {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersRef = useRef({});
  const routeRef = useRef(null);
  const [currentLocation, setCurrentLocation] = useState(null);
  const [isTracking, setIsTracking] = useState(false);
  const [trackingInterval, setTrackingInterval] = useState(null);

  // Mock delivery locations for demonstration
  const mockLocations = {
    'Chef Priya\'s Kitchen, Sec 70': { lat: 30.7333, lng: 76.7794, address: 'Chef Priya\'s Kitchen, Sec 70, Chandigarh' },
    'House 123, Phase 5, Mohali': { lat: 30.7233, lng: 76.7894, address: 'House 123, Phase 5, Mohali, Punjab' },
    'Chef Arjun\'s Cloud, Ind. Area': { lat: 30.7433, lng: 76.7694, address: 'Chef Arjun\'s Cloud, Industrial Area, Chandigarh' },
    'Global Business Park, Zirakpur': { lat: 30.7133, lng: 76.7994, address: 'Global Business Park, Zirakpur, Punjab' }
  };

  useEffect(() => {
    if (!mapRef.current) return;

    // Initialize map centered on Chandigarh
    const map = L.map(mapRef.current).setView([30.7333, 76.7794], 12);
    mapInstanceRef.current = map;

    // Add OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors'
    }).addTo(map);

    // Add traffic layer (optional)
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors'
    }).addTo(map);

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
      }
    };
  }, []);

  useEffect(() => {
    if (!mapInstanceRef.current || !activeDelivery) return;

    // Clear existing markers and route
    Object.values(markersRef.current).forEach(marker => marker.remove());
    markersRef.current = {};
    if (routeRef.current) {
      routeRef.current.remove();
      routeRef.current = null;
    }

    const map = mapInstanceRef.current;
    const bounds = L.latLngBounds();

    // Get pickup and delivery locations
    const pickupLocation = mockLocations[activeDelivery.pickup];
    const deliveryLocation = mockLocations[activeDelivery.dropoff];

    if (pickupLocation) {
      const pickupMarker = L.marker([pickupLocation.lat, pickupLocation.lng])
        .addTo(map)
        .bindPopup(`
          <div class="text-center">
            <b class="text-green-600">📍 Pickup Location</b><br>
            <small>${pickupLocation.address}</small><br>
            <button class="mt-2 px-3 py-1 bg-green-500 text-white text-xs rounded hover:bg-green-600" 
                    onclick="navigator.clipboard.writeText('${pickupLocation.address}')">
              Copy Address
            </button>
          </div>
        `);
      
      markersRef.current.pickup = pickupMarker;
      bounds.extend([pickupLocation.lat, pickupLocation.lng]);
    }

    if (deliveryLocation) {
      const deliveryMarker = L.marker([deliveryLocation.lat, deliveryLocation.lng])
        .addTo(map)
        .bindPopup(`
          <div class="text-center">
            <b class="text-red-600">🎯 Delivery Location</b><br>
            <small>${deliveryLocation.address}</small><br>
            <button class="mt-2 px-3 py-1 bg-red-500 text-white text-xs rounded hover:bg-red-600" 
                    onclick="navigator.clipboard.writeText('${deliveryLocation.address}')">
              Copy Address
            </button>
          </div>
        `);
      
      markersRef.current.delivery = deliveryMarker;
      bounds.extend([deliveryLocation.lat, deliveryLocation.lng]);
    }

    // Add current location marker if available
    if (currentLocation) {
      const currentMarker = L.marker([currentLocation.lat, currentLocation.lng])
        .addTo(map)
        .bindPopup('<b class="text-blue-600">🚗 Your Location</b>');
      
      // Custom icon for current location
      currentMarker.setIcon(L.divIcon({
        className: 'current-location-marker',
        html: '<div style="background-color: #3B82F6; width: 24px; height: 24px; border-radius: 50%; border: 3px solid white; box-shadow: 0 0 15px rgba(59,130,246,0.5);"></div>',
        iconSize: [24, 24],
        iconAnchor: [12, 12]
      }));
      
      markersRef.current.current = currentMarker;
      bounds.extend([currentLocation.lat, currentLocation.lng]);
    }

    // Draw route
    if (pickupLocation && deliveryLocation) {
      const route = L.polyline([
        [pickupLocation.lat, pickupLocation.lng],
        [deliveryLocation.lat, deliveryLocation.lng]
      ], {
        color: '#3B82F6',
        weight: 5,
        opacity: 0.8,
        dashArray: '15, 10'
      }).addTo(map);
      
      routeRef.current = route;
      
      // Add route info
      const distance = calculateDistance(pickupLocation, deliveryLocation);
      const routeInfo = L.popup()
        .setLatLng([(pickupLocation.lat + deliveryLocation.lat) / 2, (pickupLocation.lng + deliveryLocation.lng) / 2])
        .setContent(`
          <div class="text-center">
            <b class="text-blue-600">Route Info</b><br>
            <small>Distance: ${distance.toFixed(1)} km</small><br>
            <small>Est. Time: ${Math.ceil(distance * 3)} min</small>
          </div>
        `);
      
      routeInfo.addTo(map);
    }

    // Fit map to show all markers
    if (bounds.isValid()) {
      map.fitBounds(bounds, { padding: [30, 30] });
    }

  }, [activeDelivery, currentLocation]);

  const calculateDistance = (point1, point2) => {
    const R = 6371; // Earth's radius in km
    const dLat = (point2.lat - point1.lat) * Math.PI / 180;
    const dLon = (point2.lng - point1.lng) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(point1.lat * Math.PI / 180) * Math.cos(point2.lat * Math.PI / 180) *
              Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  };

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setCurrentLocation({ lat: latitude, lng: longitude });
          if (onLocationUpdate) {
            onLocationUpdate({ lat: latitude, lng: longitude });
          }
        },
        (error) => {
          console.error('Error getting location:', error);
          alert('Unable to get your location. Please check your browser permissions.');
        }
      );
    } else {
      alert('Geolocation is not supported by this browser.');
    }
  };

  const startTracking = () => {
    if (!currentLocation) {
      alert('Please get your current location first.');
      return;
    }

    setIsTracking(true);
    const interval = setInterval(() => {
      // Simulate movement (in production, this would be real GPS updates)
      if (currentLocation && activeDelivery) {
        const deliveryLocation = mockLocations[activeDelivery.dropoff];
        if (deliveryLocation) {
          // Move slightly towards delivery location
          const newLat = currentLocation.lat + (deliveryLocation.lat - currentLocation.lat) * 0.01;
          const newLng = currentLocation.lng + (deliveryLocation.lng - currentLocation.lng) * 0.01;
          setCurrentLocation({ lat: newLat, lng: newLng });
        }
      }
    }, 5000); // Update every 5 seconds

    setTrackingInterval(interval);
  };

  const stopTracking = () => {
    setIsTracking(false);
    if (trackingInterval) {
      clearInterval(trackingInterval);
      setTrackingInterval(null);
    }
  };

  const openInMaps = () => {
    if (activeDelivery) {
      const deliveryLocation = mockLocations[activeDelivery.dropoff];
      if (deliveryLocation) {
        const url = `https://www.google.com/maps/dir/?api=1&destination=${deliveryLocation.lat},${deliveryLocation.lng}`;
        window.open(url, '_blank');
      }
    }
  };

  return (
    <div className="live-tracking-map">
      <div className="mb-4 flex flex-wrap justify-between items-center gap-2">
        <h4 className="text-lg font-semibold text-gray-800">Live Delivery Tracking</h4>
        <div className="flex gap-2">
          <button
            onClick={getCurrentLocation}
            className="px-3 py-1 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 transition-colors"
          >
            📍 Get Location
          </button>
          {currentLocation && (
            <>
              <button
                onClick={isTracking ? stopTracking : startTracking}
                className={`px-3 py-1 text-white text-sm rounded-md transition-colors ${
                  isTracking ? 'bg-red-600 hover:bg-red-700' : 'bg-green-600 hover:bg-green-700'
                }`}
              >
                {isTracking ? '⏹️ Stop Tracking' : '▶️ Start Tracking'}
              </button>
              <button
                onClick={openInMaps}
                className="px-3 py-1 bg-purple-600 text-white text-sm rounded-md hover:bg-purple-700 transition-colors"
              >
                🗺️ Open in Maps
              </button>
            </>
          )}
        </div>
      </div>
      
      {currentLocation && (
        <div className="mb-3 p-3 bg-blue-50 rounded-lg">
          <p className="text-sm text-blue-800">
            <strong>Your Location:</strong> {currentLocation.lat.toFixed(6)}, {currentLocation.lng.toFixed(6)}
            {isTracking && <span className="ml-2 text-green-600">🔄 Live tracking active</span>}
          </p>
        </div>
      )}

      <div 
        ref={mapRef} 
        style={{ height: '500px', width: '100%' }}
        className="rounded-lg border border-gray-300 shadow-sm"
      />
    </div>
  );
};

export default LiveTrackingMap;

