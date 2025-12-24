
import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import SplashScreen from './screens/SplashScreen';
import HomeScreen from './screens/HomeScreen';
import CategoriesScreen from './screens/CategoriesScreen';
import SearchResultsScreen from './screens/SearchResultsScreen';
import DetailScreen from './screens/DetailScreen';
import ProfileScreen from './screens/ProfileScreen';
import FavoritesScreen from './screens/FavoritesScreen';

const MobileOnlyWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    const checkSize = () => {
      // Mobile-only check for WebView optimization
      setIsMobile(window.innerWidth <= 500);
    };
    checkSize();
    window.addEventListener('resize', checkSize);
    return () => window.removeEventListener('resize', checkSize);
  }, []);

  if (!isMobile) {
    return (
      <div className="fixed inset-0 bg-teal-600 flex flex-col items-center justify-center text-white p-10 text-center">
        <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center mb-6 text-4xl">📱</div>
        <h1 className="text-2xl font-bold mb-2">Mobile Version Only</h1>
        <p className="opacity-80 max-w-sm">
          Pallapatti App is designed for mobile devices. Please open this link on your smartphone or use Chrome DevTools Mobile Emulation.
        </p>
      </div>
    );
  }

  return <div className="max-w-[430px] mx-auto min-h-screen relative shadow-2xl bg-white overflow-x-hidden">{children}</div>;
};

const App: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const hasSplashed = sessionStorage.getItem('pallapatti_splashed');
    // If we are at the root and haven't shown the splash screen in this session, trigger navigation to splash
    if (!hasSplashed && location.pathname === '/') {
      navigate('/splash', { replace: true });
    }
  }, [location.pathname, navigate]);

  return (
    <MobileOnlyWrapper>
      <div className="no-select">
        <Routes>
          <Route path="/splash" element={<SplashScreen />} />
          <Route path="/" element={<HomeScreen />} />
          <Route path="/categories" element={<CategoriesScreen />} />
          <Route path="/search" element={<SearchResultsScreen />} />
          <Route path="/detail/:id" element={<DetailScreen />} />
          <Route path="/favorites" element={<FavoritesScreen />} />
          <Route path="/profile" element={<ProfileScreen />} />
        </Routes>
      </div>
    </MobileOnlyWrapper>
  );
};

export default App;
