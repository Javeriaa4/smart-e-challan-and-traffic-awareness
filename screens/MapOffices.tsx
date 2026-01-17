
import React from 'react';
import { TRAFFIC_OFFICES } from '../constants';

interface MapOfficesProps {
  onBack: () => void;
}

const MapOffices: React.FC<MapOfficesProps> = ({ onBack }) => {
  return (
    <div className="flex-1 flex flex-col bg-gray-100 relative">
      <div className="absolute top-0 left-0 right-0 z-10 bg-gradient-to-b from-black/60 to-transparent p-6 flex items-center pointer-events-none">
        <button onClick={onBack} className="text-white text-2xl mr-4 pointer-events-auto">←</button>
        <h1 className="text-white text-xl font-bold">Nearby Offices</h1>
      </div>

      {/* Functional Live Map centered on Pakistan */}
      <div className="flex-1 bg-gray-300 relative overflow-hidden">
        <iframe
          title="Pakistan Traffic Map"
          className="w-full h-full border-none"
          src="https://www.openstreetmap.org/export/embed.html?bbox=60.87,23.63,79.48,37.08&layer=mapnik"
        ></iframe>
        
        {/* Mock Pins Overlaid - pointer-events-none to allow map interaction */}
        <div className="absolute top-1/4 left-1/3 text-3xl animate-bounce pointer-events-none">📍</div>
        <div className="absolute top-1/2 left-1/2 text-3xl animate-bounce pointer-events-none">📍</div>
        <div className="absolute bottom-1/3 right-1/4 text-3xl animate-bounce pointer-events-none">📍</div>

        {/* User Location Indicator */}
        <div className="absolute top-1/2 left-1/2 w-6 h-6 bg-blue-500 border-4 border-white rounded-full shadow-lg transform -translate-x-1/2 -translate-y-1/2 pointer-events-none">
            <div className="absolute inset-0 bg-blue-500 rounded-full animate-ping opacity-50"></div>
        </div>
      </div>

      {/* Bottom Sheet List */}
      <div className="bg-white p-6 rounded-t-3xl shadow-2xl z-20 max-h-80 overflow-y-auto">
        <h3 className="text-gray-800 font-bold mb-4 flex items-center">
            <span className="mr-2">🏪</span> Traffic Offices Found
        </h3>
        <div className="space-y-3">
          {TRAFFIC_OFFICES.map((office) => (
            <div key={office.id} className="p-4 bg-gray-50 rounded-2xl flex items-center justify-between border border-gray-100">
              <div>
                <p className="font-bold text-gray-800 text-sm">{office.name}</p>
                <p className="text-xs text-gray-400">{office.address}</p>
              </div>
              <button className="bg-emerald-100 text-emerald-600 px-3 py-1 rounded-lg text-xs font-bold">DIRECTIONS</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MapOffices;
