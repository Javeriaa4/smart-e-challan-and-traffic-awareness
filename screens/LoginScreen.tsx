
import React, { useState } from 'react';
import { User } from '../types';
import { COLORS } from '../constants';

interface LoginProps {
  onLogin: (user: User) => void;
  onNavigateSignup: () => void;
}

const LoginScreen: React.FC<LoginProps> = ({ onLogin, onNavigateSignup }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password.length >= 6) {
      // Mock login
      onLogin({
        id: '1',
        name: email.split('@')[0].toUpperCase(),
        email: email,
        phone: '03001234567',
        cnic: '35201-1234567-1'
      });
    } else {
      setError('Please enter valid credentials (Password min 6 chars)');
    }
  };

  return (
    <div className="flex-1 flex flex-col p-8 justify-center bg-emerald-900 text-white">
      <div className="text-center mb-12">
        <div className="w-24 h-24 bg-white rounded-full mx-auto mb-4 flex items-center justify-center">
            <span className="text-emerald-900 text-4xl font-bold">🇵🇰</span>
        </div>
        <h1 className="text-3xl font-bold">Smart E-Challan</h1>
        <p className="text-emerald-200 mt-2">Traffic Awareness & Services</p>
      </div>

      <form onSubmit={handleLogin} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Email / CNIC</label>
          <input
            type="text"
            className="w-full p-3 rounded-lg bg-emerald-800 border border-emerald-700 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            placeholder="example@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Password</label>
          <input
            type="password"
            className="w-full p-3 rounded-lg bg-emerald-800 border border-emerald-700 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        {error && <p className="text-red-400 text-sm">{error}</p>}
        
        <button
          type="submit"
          className="w-full bg-yellow-400 text-emerald-900 font-bold py-3 rounded-lg hover:bg-yellow-300 transition-colors shadow-lg"
        >
          Login
        </button>
      </form>

      <div className="mt-8 text-center text-sm text-emerald-200">
        Don't have an account? 
        <button onClick={onNavigateSignup} className="ml-1 text-white font-bold underline">Sign Up</button>
      </div>
    </div>
  );
};

export default LoginScreen;
