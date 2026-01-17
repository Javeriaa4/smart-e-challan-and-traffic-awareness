
import React, { useState } from 'react';
import { User } from '../types';

interface SignupProps {
  onSignup: (user: User) => void;
  onNavigateLogin: () => void;
}

const SignupScreen: React.FC<SignupProps> = ({ onSignup, onNavigateLogin }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    cnic: '',
    password: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate signup
    onSignup({
      id: Math.random().toString(36).substr(2, 9),
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      cnic: formData.cnic
    });
  };

  return (
    <div className="flex-1 flex flex-col p-8 bg-emerald-900 text-white overflow-y-auto">
      <h2 className="text-3xl font-bold mb-8 mt-12 text-center">Join Sarak Dost</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Full Name</label>
          <input
            required
            className="w-full p-3 rounded-lg bg-emerald-800 border border-emerald-700"
            onChange={e => setFormData({...formData, name: e.target.value})}
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">CNIC Number</label>
          <input
            required
            placeholder="35201-xxxxxxx-x"
            className="w-full p-3 rounded-lg bg-emerald-800 border border-emerald-700"
            onChange={e => setFormData({...formData, cnic: e.target.value})}
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            required
            type="email"
            className="w-full p-3 rounded-lg bg-emerald-800 border border-emerald-700"
            onChange={e => setFormData({...formData, email: e.target.value})}
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Phone</label>
          <input
            required
            placeholder="03xx-xxxxxxx"
            className="w-full p-3 rounded-lg bg-emerald-800 border border-emerald-700"
            onChange={e => setFormData({...formData, phone: e.target.value})}
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Password</label>
          <input
            required
            type="password"
            className="w-full p-3 rounded-lg bg-emerald-800 border border-emerald-700"
            onChange={e => setFormData({...formData, password: e.target.value})}
          />
        </div>

        <button
          type="submit"
          className="w-full bg-yellow-400 text-emerald-900 font-bold py-3 rounded-lg mt-4 shadow-lg"
        >
          Create Account
        </button>
      </form>

      <button onClick={onNavigateLogin} className="mt-6 text-emerald-200 text-sm text-center">
        Already have an account? <span className="text-white underline">Login</span>
      </button>
    </div>
  );
};

export default SignupScreen;
