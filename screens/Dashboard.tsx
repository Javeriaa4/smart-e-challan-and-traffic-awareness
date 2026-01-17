
import React from 'react';
import { Screen, User } from '../types';

interface DashboardProps {
  user: User | null;
  onNavigate: (screen: Screen) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, onNavigate }) => {
  const menuItems = [
    { id: Screen.CHALLAN_CHECK, title: 'Check Challan', icon: '📝', color: 'bg-blue-100 text-blue-600' },
    { id: Screen.SCAN_VEHICLE, title: 'Scan Vehicle', icon: '📸', color: 'bg-purple-100 text-purple-600' },
    { id: Screen.TRAFFIC_RULES, title: 'Traffic Rules', icon: '🚦', color: 'bg-green-100 text-green-600' },
    { id: Screen.MAP_OFFICES, title: 'Nearby Offices', icon: '📍', color: 'bg-red-100 text-red-600' },
    { id: Screen.CHATBOT, title: 'AI Assistant', icon: '🤖', color: 'bg-indigo-100 text-indigo-600' },
    { id: Screen.PROFILE, title: 'My Profile', icon: '👤', color: 'bg-gray-100 text-gray-600' },
  ];

  return (
    <div className="flex-1 flex flex-col bg-gray-50 overflow-y-auto">
      {/* Header */}
      <div className="bg-emerald-900 p-6 rounded-b-3xl shadow-lg">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h3 className="text-emerald-200 text-sm">Welcome back,</h3>
            <h1 className="text-white text-xl font-bold">{user?.name || 'User'}</h1>
          </div>
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-2xl">
            🇵🇰
          </div>
        </div>
        
        <div className="bg-emerald-800/50 p-4 rounded-2xl flex items-center justify-between">
          <div className="flex items-center">
            <span className="text-2xl mr-3">💰</span>
            <div>
              <p className="text-emerald-200 text-xs">Unpaid Challans</p>
              <p className="text-white font-bold">2 Records Found</p>
            </div>
          </div>
          <button 
            onClick={() => onNavigate(Screen.CHALLAN_CHECK)}
            className="bg-yellow-400 text-emerald-900 text-xs font-bold px-4 py-2 rounded-lg"
          >
            PAY NOW
          </button>
        </div>
      </div>

      {/* Live Map Card */}
      <div className="px-6 mt-6">
        <div className="bg-white p-4 rounded-3xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-bold text-gray-800 text-sm flex items-center">
              <span className="mr-2">🗺️</span> Live Traffic View
            </h3>
            <button 
              onClick={() => onNavigate(Screen.MAP_OFFICES)}
              className="text-emerald-600 text-xs font-bold uppercase"
            >
              Expand
            </button>
          </div>
          <div className="h-40 w-full bg-gray-200 rounded-2xl overflow-hidden relative">
            <iframe
              title="Dashboard Traffic Map"
              className="w-full h-full border-none pointer-events-none"
              src="https://www.openstreetmap.org/export/embed.html?bbox=74.2,31.4,74.5,31.6&layer=mapnik"
            ></iframe>
            <div className="absolute inset-0 bg-transparent"></div>
            <div className="absolute bottom-2 left-2 bg-white/90 px-2 py-1 rounded-lg text-[10px] font-bold text-emerald-800 shadow-sm">
              Lahore, PK
            </div>
          </div>
        </div>
      </div>

      {/* Grid Menu */}
      <div className="p-6 grid grid-cols-2 gap-4">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center justify-center space-y-3 active:scale-95 transition-transform"
          >
            <div className={`w-14 h-14 ${item.color} rounded-2xl flex items-center justify-center text-3xl shadow-inner`}>
              {item.icon}
            </div>
            <span className="text-gray-800 font-semibold text-sm">{item.title}</span>
          </button>
        ))}
      </div>

      {/* Awareness Banner */}
      <div className="px-6 mb-6">
        <div className="bg-green-600 rounded-3xl p-5 text-white flex items-center relative overflow-hidden">
          <div className="flex-1 z-10">
            <h4 className="font-bold text-lg">Road Safety Tip</h4>
            <p className="text-green-100 text-sm mt-1">"Wear your helmet for your family, not for the police."</p>
          </div>
          <div className="text-5xl opacity-20 absolute -right-4 -bottom-4 rotate-12">
            🏍️
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
