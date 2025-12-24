
import React from 'react';
import AppHeader from '../components/AppHeader';
import BottomNav from '../components/BottomNav';
import SearchBar from '../components/SearchBar';
import CategoryCard from '../components/CategoryCard';
import ListingCard from '../components/ListingCard';
import { CATEGORIES, LISTINGS } from '../data';

const HomeScreen: React.FC = () => {
  const recentListings = LISTINGS.slice(0, 3);
  const mainCategories = CATEGORIES.slice(0, 8); // The first 8 items for the 2x4 grid

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      <AppHeader />
      
      {/* Hero Slider Section */}
      <div className="relative w-full h-[38vh] bg-gradient-to-br from-teal-500 to-teal-700 overflow-hidden rounded-b-[40px] shadow-lg">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 left-10 w-20 h-20 border-4 border-white rounded-full animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-32 h-32 border-2 border-white rounded-3xl rotate-45"></div>
        </div>
        
        <div className="relative h-full flex flex-col justify-center px-8 text-white">
          <h2 className="text-3xl font-black leading-tight drop-shadow-md">
            Find Everything <br /> 
            <span className="text-teal-200">In Pallapatti</span>
          </h2>
          <p className="mt-2 text-teal-50 text-sm font-medium opacity-90">
            Connecting our community, <br /> one click at a time.
          </p>
          <div className="absolute right-[-20px] bottom-10 opacity-30 select-none">
             <span className="text-[120px]">📍</span>
          </div>
        </div>
      </div>

      {/* Overlapping Menu Card */}
      <div className="relative px-5 -mt-14 z-10">
        <div className="bg-white rounded-[32px] p-6 shadow-[0_10px_30px_rgba(0,0,0,0.08)] border border-gray-50">
          <div className="grid grid-cols-4 gap-x-2 gap-y-6">
            {mainCategories.map(cat => (
              <CategoryCard key={cat.id} category={cat} />
            ))}
          </div>
        </div>
      </div>

      {/* Search Section */}
      <div className="mt-4">
        <SearchBar readonly />
      </div>

      {/* Recent Listings Section */}
      <section className="px-5 py-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
            <span className="w-1.5 h-6 bg-teal-500 rounded-full"></span>
            Recently Added
          </h2>
          <button className="text-teal-600 text-xs font-bold uppercase tracking-wider active:opacity-50 transition-opacity">
            View All
          </button>
        </div>
        
        <div className="space-y-3">
          {recentListings.map(listing => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>

        {/* Call to Action Banner */}
        <div className="mt-6 bg-white rounded-3xl p-5 shadow-sm border border-teal-50 flex items-center justify-between">
          <div className="flex-1">
            <h3 className="font-bold text-gray-800">Add Business</h3>
            <p className="text-gray-400 text-[10px] mt-0.5">Reach thousands of locals daily.</p>
          </div>
          <button className="bg-teal-600 text-white px-4 py-2 rounded-xl text-[10px] font-bold shadow-md active:scale-95 transition-transform">
            GET STARTED
          </button>
        </div>
      </section>

      <BottomNav />
    </div>
  );
};

export default HomeScreen;
