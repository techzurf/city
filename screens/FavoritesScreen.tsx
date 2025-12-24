
import React from 'react';
import AppHeader from '../components/AppHeader';
import BottomNav from '../components/BottomNav';

const FavoritesScreen: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <AppHeader title="My Favorites" />
      
      <div className="flex flex-col items-center justify-center py-32 text-center px-10">
        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-6">
          <span className="text-4xl grayscale opacity-50">❤️</span>
        </div>
        <h3 className="text-lg font-bold text-gray-700">No Favorites Yet</h3>
        <p className="text-gray-400 text-sm mt-2">Start adding people and businesses to your favorites for quick access.</p>
        <button 
          onClick={() => window.location.hash = '#/'}
          className="mt-6 text-teal-600 font-bold border-2 border-teal-600 px-6 py-2 rounded-xl active:bg-teal-50"
        >
          EXPLORE NOW
        </button>
      </div>
      
      <BottomNav />
    </div>
  );
};

export default FavoritesScreen;
