
import React, { useState, useRef, useEffect } from 'react';

interface ScanVehicleProps {
  onBack: () => void;
}

const ScanVehicle: React.FC<ScanVehicleProps> = ({ onBack }) => {
  const [scanning, setScanning] = useState(true);
  const [result, setResult] = useState<any>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (scanning) {
        startCamera();
    }
    return () => {
        stopCamera();
    };
  }, [scanning]);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Camera access denied", err);
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
    }
  };

  const handleScan = () => {
    setScanning(false);
    // Simulate processing
    setTimeout(() => {
      setResult({
        plate: 'LHR-22-4545',
        owner: 'Ali Ahmed',
        model: 'Toyota Corolla 2022',
        color: 'White',
        insurance: 'Valid',
        taxStatus: 'Cleared'
      });
    }, 1000);
  };

  return (
    <div className="flex-1 flex flex-col bg-black relative">
      <div className="absolute top-0 left-0 right-0 z-10 bg-gradient-to-b from-black/80 to-transparent p-6 flex items-center">
        <button onClick={onBack} className="text-white text-2xl mr-4">←</button>
        <h1 className="text-white text-xl font-bold">Vehicle Scanner</h1>
      </div>

      <div className="flex-1 flex items-center justify-center relative overflow-hidden">
        {scanning ? (
          <>
            <video
              ref={videoRef}
              autoPlay
              playsInline
              className="absolute inset-0 w-full h-full object-cover"
            />
            {/* Scanner Frame Overlay */}
            <div className="z-10 w-64 h-40 border-2 border-emerald-400 rounded-lg relative">
              <div className="absolute top-0 left-0 w-4 h-4 border-t-4 border-l-4 border-white"></div>
              <div className="absolute top-0 right-0 w-4 h-4 border-t-4 border-r-4 border-white"></div>
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b-4 border-l-4 border-white"></div>
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-4 border-r-4 border-white"></div>
              {/* Scanline */}
              <div className="w-full h-1 bg-emerald-400/50 absolute top-0 animate-[bounce_2s_infinite]"></div>
            </div>
            
            <div className="absolute bottom-10 z-20 w-full px-8">
              <button
                onClick={handleScan}
                className="w-full bg-emerald-600 text-white font-bold py-4 rounded-2xl shadow-2xl active:scale-95 transition-transform"
              >
                SNAP TO ANALYZE
              </button>
            </div>
          </>
        ) : (
          <div className="bg-white w-full h-full flex flex-col p-8 pt-24 animate-in slide-in-from-bottom duration-500">
            <div className="flex items-center space-x-4 mb-8">
              <div className="w-20 h-20 bg-emerald-100 rounded-2xl flex items-center justify-center text-4xl">
                🚗
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-800">{result?.plate}</h2>
                <p className="text-emerald-600 font-semibold">{result?.owner}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-gray-50 rounded-2xl">
                <p className="text-xs text-gray-400">Make & Model</p>
                <p className="font-bold text-gray-700 text-sm">{result?.model}</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-2xl">
                <p className="text-xs text-gray-400">Vehicle Color</p>
                <p className="font-bold text-gray-700 text-sm">{result?.color}</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-2xl">
                <p className="text-xs text-gray-400">Insurance Status</p>
                <p className="font-bold text-green-600 text-sm">{result?.insurance}</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-2xl">
                <p className="text-xs text-gray-400">Tax Status</p>
                <p className="font-bold text-green-600 text-sm">{result?.taxStatus}</p>
              </div>
            </div>

            <div className="mt-8 p-4 border-2 border-dashed border-gray-100 rounded-2xl flex items-center justify-between">
              <div>
                <p className="font-bold text-gray-800">No Crimes Detected</p>
                <p className="text-xs text-gray-400">Vehicle is clear in police database.</p>
              </div>
              <div className="text-green-500 text-2xl">✔️</div>
            </div>

            <button
              onClick={() => { setScanning(true); setResult(null); }}
              className="mt-auto bg-gray-800 text-white font-bold py-4 rounded-2xl"
            >
              SCAN ANOTHER
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ScanVehicle;
