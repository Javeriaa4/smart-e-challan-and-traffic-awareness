
import React, { useState } from 'react';
import { MOCK_CHALLANS } from '../constants';
import { ChallanRecord } from '../types';

interface ChallanCheckProps {
  onBack: () => void;
}

const ChallanCheck: React.FC<ChallanCheckProps> = ({ onBack }) => {
  const [plate, setPlate] = useState('');
  const [results, setResults] = useState<ChallanRecord[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [payingId, setPayingId] = useState<string | null>(null);

  const handleSearch = () => {
    const filtered = MOCK_CHALLANS.filter(c => c.vehicleNumber.toLowerCase().includes(plate.toLowerCase()));
    setResults(filtered);
    setHasSearched(true);
  };

  const handlePay = (id: string) => {
    setPayingId(id);
    setTimeout(() => {
      alert("Payment Successful! Mock transaction completed via JazzCash.");
      setResults(prev => prev.map(c => c.id === id ? { ...c, status: 'Paid' } : c));
      setPayingId(null);
    }, 1500);
  };

  return (
    <div className="flex-1 flex flex-col bg-gray-50 overflow-y-auto pb-20">
      <div className="bg-emerald-900 p-6 flex items-center">
        <button onClick={onBack} className="text-white text-2xl mr-4">←</button>
        <h1 className="text-white text-xl font-bold">Check E-Challan</h1>
      </div>

      <div className="p-6">
        <div className="bg-white p-6 rounded-3xl shadow-sm mb-6 border border-emerald-100">
          <label className="block text-gray-600 text-sm font-medium mb-2">Vehicle Plate Number</label>
          <div className="flex space-x-2">
            <input
              type="text"
              placeholder="e.g. LEA-24-1234"
              className="flex-1 p-3 border rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
              value={plate}
              onChange={(e) => setPlate(e.target.value.toUpperCase())}
            />
            <button
              onClick={handleSearch}
              className="bg-emerald-600 text-white px-6 rounded-xl font-bold shadow-md active:bg-emerald-700"
            >
              Check
            </button>
          </div>
          <p className="text-xs text-gray-400 mt-2 italic">Search for registered vehicle numbers to view pending fines.</p>
        </div>

        {hasSearched && results.length === 0 && (
          <div className="text-center py-12">
            <span className="text-5xl block mb-4">🎉</span>
            <p className="text-gray-600 font-semibold">No Pending Challans Found!</p>
            <p className="text-gray-400 text-sm">Safe driving, citizen.</p>
          </div>
        )}

        <div className="space-y-4">
          {results.map((challan) => (
            <div key={challan.id} className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100 flex flex-col relative overflow-hidden">
              <div className={`absolute top-0 right-0 px-4 py-1 rounded-bl-xl text-[10px] font-bold uppercase ${challan.status === 'Paid' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                {challan.status}
              </div>
              
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h4 className="font-bold text-gray-800 text-lg">{challan.vehicleNumber}</h4>
                  <p className="text-emerald-600 font-semibold text-sm">{challan.violation}</p>
                </div>
                <div className="text-right">
                  <p className="text-gray-400 text-xs">{challan.date}</p>
                  <p className="font-bold text-gray-800">PKR {challan.amount}</p>
                </div>
              </div>

              <div className="flex items-center text-gray-500 text-xs mb-4">
                <span>📍 {challan.location}</span>
              </div>

              {challan.status === 'Unpaid' && (
                <button
                  disabled={payingId === challan.id}
                  onClick={() => handlePay(challan.id)}
                  className="w-full bg-emerald-900 text-white py-2 rounded-xl text-sm font-bold shadow-lg disabled:opacity-50"
                >
                  {payingId === challan.id ? 'Processing...' : 'Pay with e-Wallet'}
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ChallanCheck;
