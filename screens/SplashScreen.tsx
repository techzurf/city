
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const SplashScreen: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      // Use sessionStorage to ensure splash only shows once per session
      sessionStorage.setItem('pallapatti_splashed', 'true');
      // Navigate to the home route
      navigate('/', { replace: true });
    }, 1500);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="fixed inset-0 bg-teal-600 flex flex-col items-center justify-center z-[9999]">
      <div className="w-24 h-24 bg-white rounded-3xl shadow-2xl flex items-center justify-center mb-6 animate-bounce">
        <span className="text-4xl">📍</span>
      </div>
      <h1 className="text-3xl font-extrabold text-white tracking-tight">Pallapatti</h1>
      <p className="text-teal-100 mt-2 font-medium opacity-80">Local Directory App</p>
      
      <div className="absolute bottom-10">
        <div className="flex gap-1">
          <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
          <div className="w-2 h-2 bg-white rounded-full animate-pulse delay-75"></div>
          <div className="w-2 h-2 bg-white rounded-full animate-pulse delay-150"></div>
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;
