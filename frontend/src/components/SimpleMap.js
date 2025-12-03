import React from 'react';

const SimpleMap = ({ 
  title = "Map View",
  height = "300px",
  children = null 
}) => {
  return (
    <div className="simple-map-container">
      <div className="mb-3">
        <h5 className="text-sm font-medium text-gray-700">{title}</h5>
      </div>
      <div 
        style={{ height, width: '100%' }}
        className="rounded-lg border border-gray-300 shadow-sm bg-gray-100 flex items-center justify-center"
      >
        {children || (
          <div className="text-center text-gray-500">
            <div className="text-4xl mb-2">🗺️</div>
            <p className="text-sm">Map Component</p>
            <p className="text-xs mt-1">Install Leaflet.js for full functionality</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SimpleMap;