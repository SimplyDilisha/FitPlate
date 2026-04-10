import React, { useState } from 'react';
import Onboarding from './components/Onboarding';
import Dashboard from './components/Dashboard';

function App() {
  const [userProfile, setUserProfile] = useState(null);

  const handleOnboardingComplete = (data) => {
    // Save to localStorage for persistence
    localStorage.setItem('nutrisense_profile', JSON.stringify(data));
    setUserProfile(data);
  };

  // Check localStorage on mount
  React.useEffect(() => {
    const saved = localStorage.getItem('nutrisense_profile');
    if (saved) {
      try {
        setUserProfile(JSON.parse(saved));
      } catch (e) {
        localStorage.removeItem('nutrisense_profile');
      }
    }
  }, []);

  if (!userProfile) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  return <Dashboard userProfile={userProfile} />;
}

export default App;
