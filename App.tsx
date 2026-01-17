
import React, { useState, useEffect } from 'react';
import { Screen, User } from './types';
import LoginScreen from './screens/LoginScreen';
import SignupScreen from './screens/SignupScreen';
import Dashboard from './screens/Dashboard';
import ChallanCheck from './screens/ChallanCheck';
import ScanVehicle from './screens/ScanVehicle';
import TrafficRulesScreen from './screens/TrafficRulesScreen';
import MapOffices from './screens/MapOffices';
import ChatbotScreen from './screens/ChatbotScreen';
import ProfileScreen from './screens/ProfileScreen';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>(Screen.LOGIN);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  // Simple state-based router
  const renderScreen = () => {
    switch (currentScreen) {
      case Screen.LOGIN:
        return <LoginScreen 
          onLogin={(user) => { setCurrentUser(user); setCurrentScreen(Screen.DASHBOARD); }} 
          onNavigateSignup={() => setCurrentScreen(Screen.SIGNUP)} 
        />;
      case Screen.SIGNUP:
        return <SignupScreen 
          onSignup={(user) => { setCurrentUser(user); setCurrentScreen(Screen.DASHBOARD); }} 
          onNavigateLogin={() => setCurrentScreen(Screen.LOGIN)} 
        />;
      case Screen.DASHBOARD:
        return <Dashboard 
          user={currentUser} 
          onNavigate={(screen) => setCurrentScreen(screen)} 
        />;
      case Screen.CHALLAN_CHECK:
        return <ChallanCheck onBack={() => setCurrentScreen(Screen.DASHBOARD)} />;
      case Screen.SCAN_VEHICLE:
        return <ScanVehicle onBack={() => setCurrentScreen(Screen.DASHBOARD)} />;
      case Screen.TRAFFIC_RULES:
        return <TrafficRulesScreen onBack={() => setCurrentScreen(Screen.DASHBOARD)} />;
      case Screen.MAP_OFFICES:
        return <MapOffices onBack={() => setCurrentScreen(Screen.DASHBOARD)} />;
      case Screen.CHATBOT:
        return <ChatbotScreen onBack={() => setCurrentScreen(Screen.DASHBOARD)} />;
      case Screen.PROFILE:
        return <ProfileScreen 
          user={currentUser} 
          onUpdateUser={setCurrentUser}
          onLogout={() => { setCurrentUser(null); setCurrentScreen(Screen.LOGIN); }} 
          onBack={() => setCurrentScreen(Screen.DASHBOARD)} 
        />;
      default:
        return <Dashboard user={currentUser} onNavigate={setCurrentScreen} />;
    }
  };

  return (
    <div className="mobile-container flex flex-col h-screen overflow-hidden">
      {renderScreen()}
    </div>
  );
};

export default App;
