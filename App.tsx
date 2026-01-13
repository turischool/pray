
import React, { useState, useEffect } from 'react';
import LandingPage from './pages/LandingPage';
import PaymentPage from './pages/PaymentPage';

function App() {
  const [currentRoute, setCurrentRoute] = useState<string>(window.location.hash || '#');

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentRoute(window.location.hash || '#');
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateToPayment = () => {
    window.location.hash = 'payment';
  };

  const navigateToHome = () => {
    window.location.hash = '';
  };

  return (
    <div className="font-inter">
      {currentRoute === '#payment' ? (
        <PaymentPage onBack={navigateToHome} />
      ) : (
        <LandingPage onNavigateToPayment={navigateToPayment} />
      )}
    </div>
  );
}

export default App;
