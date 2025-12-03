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

const ChefLocationMap = ({ 
  restaurantLocation = null,
  height = "300px"
}) => {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markerRef = useRef(null);

  useEffect(() => {
    if (!mapRef.current) return;

    // Initialize map centered on Chandigarh
    const map = L.map(mapRef.current).setView([30.7333, 76.7794], 12);
    mapInstanceRef.current = map;

    // Add OpenStreetMap tiles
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
    if (!mapInstanceRef.current) return;

    // Clear existing marker
    if (markerRef.current) {
      markerRef.current.remove();
      markerRef.current = null;
    }

    const map = mapInstanceRef.current;

    // Add restaurant location marker if available
    if (restaurantLocation) {
      const marker = L.marker([restaurantLocation.lat, restaurantLocation.lng])
        .addTo(map)
        .bindPopup(`
          <div class="text-center">
            <b class="text-orange-600">🏪 ${restaurantLocation.name}</b><br>
            <small>${restaurantLocation.address}</small><br>
            <small class="text-gray-500">${restaurantLocation.phone}</small>
          </div>
        `);
      
      markerRef.current = marker;
      
      // Center map on restaurant location
      map.setView([restaurantLocation.lat, restaurantLocation.lng], 15);
    }

  }, [restaurantLocation]);

  return (
    <div className="chef-location-map">
      <div className="mb-3">
        <h5 className="text-sm font-medium text-gray-700">Restaurant Location</h5>
      </div>
      <div 
        ref={mapRef} 
        style={{ height, width: '100%' }}
        className="rounded-lg border border-gray-300 shadow-sm"
      />
    </div>
  );
};

export default ChefLocationMap;

