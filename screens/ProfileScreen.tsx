
import React, { useState } from 'react';
import { User } from '../types';

interface ProfileProps {
  user: User | null;
  onUpdateUser: (user: User) => void;
  onLogout: () => void;
  onBack: () => void;
}

const ProfileScreen: React.FC<ProfileProps> = ({ user, onUpdateUser, onLogout, onBack }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedUser, setEditedUser] = useState(user || {
    id: '1',
    name: 'User',
    email: 'user@email.com',
    phone: '03001234567',
    cnic: '35201-1234567-1'
  });

  const handleSave = () => {
    onUpdateUser(editedUser);
    setIsEditing(false);
  };

  return (
    <div className="flex-1 flex flex-col bg-gray-50 overflow-y-auto">
      <div className="bg-emerald-900 p-6 pt-12 text-center rounded-b-[40px] shadow-lg">
        <div className="relative inline-block">
          <div className="w-24 h-24 bg-white rounded-full mx-auto mb-4 border-4 border-emerald-800 flex items-center justify-center text-4xl overflow-hidden">
            👤
          </div>
          <button className="absolute bottom-2 right-0 bg-yellow-400 p-2 rounded-full text-xs shadow-md border-2 border-emerald-900">
            📸
          </button>
        </div>
        <h2 className="text-white text-2xl font-bold">{user?.name}</h2>
        <p className="text-emerald-300 text-sm">{user?.email}</p>
      </div>

      <div className="p-8 space-y-6">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 space-y-4">
          <div className="flex justify-between items-center mb-2">
            <h3 className="font-bold text-gray-800">Personal Information</h3>
            <button 
              onClick={() => isEditing ? handleSave() : setIsEditing(true)}
              className="text-emerald-600 font-bold text-xs uppercase"
            >
              {isEditing ? 'Save' : 'Edit'}
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-xs text-gray-400 font-bold uppercase tracking-wider">Full Name</label>
              {isEditing ? (
                <input 
                  className="w-full border-b border-emerald-200 py-1 focus:outline-none" 
                  value={editedUser.name}
                  onChange={e => setEditedUser({...editedUser, name: e.target.value})}
                />
              ) : (
                <p className="text-gray-700 font-semibold">{user?.name}</p>
              )}
            </div>
            <div>
              <label className="text-xs text-gray-400 font-bold uppercase tracking-wider">CNIC Number</label>
              <p className="text-gray-700 font-semibold">{user?.cnic}</p>
            </div>
            <div>
              <label className="text-xs text-gray-400 font-bold uppercase tracking-wider">Mobile Number</label>
              {isEditing ? (
                <input 
                  className="w-full border-b border-emerald-200 py-1 focus:outline-none" 
                  value={editedUser.phone}
                  onChange={e => setEditedUser({...editedUser, phone: e.target.value})}
                />
              ) : (
                <p className="text-gray-700 font-semibold">{user?.phone}</p>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <button className="w-full bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center text-gray-700 font-semibold text-sm">
            <span className="mr-3">🔒</span> Security Settings
          </button>
          <button className="w-full bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center text-gray-700 font-semibold text-sm">
            <span className="mr-3">📄</span> Usage History
          </button>
          <button 
            onClick={onLogout}
            className="w-full bg-red-50 p-4 rounded-2xl shadow-sm border border-red-100 flex items-center text-red-600 font-bold text-sm"
          >
            <span className="mr-3">🚪</span> Logout Account
          </button>
        </div>
      </div>

      <div className="mt-auto p-6">
        <button 
          onClick={onBack}
          className="w-full bg-gray-800 text-white font-bold py-4 rounded-2xl shadow-lg"
        >
          BACK TO HOME
        </button>
      </div>
    </div>
  );
};

export default ProfileScreen;
