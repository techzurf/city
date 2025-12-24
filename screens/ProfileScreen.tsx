
import React from 'react';
import AppHeader from '../components/AppHeader';
import BottomNav from '../components/BottomNav';

const ProfileScreen: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <AppHeader title="Information" />
      
      <div className="p-4">
        <div className="bg-white rounded-3xl p-8 shadow-sm flex flex-col items-center mb-6">
          <div className="w-24 h-24 bg-teal-50 rounded-full flex items-center justify-center mb-4">
             <span className="text-5xl">📍</span>
          </div>
          <h2 className="text-xl font-bold text-gray-800">Pallapatti App</h2>
          <p className="text-gray-400 text-sm">v1.0.4 (Build 2024)</p>
        </div>

        <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
           <button className="w-full px-6 py-4 flex items-center justify-between active:bg-gray-50 border-b border-gray-50">
             <div className="flex items-center gap-4">
               <span className="text-blue-500">📄</span>
               <span className="text-sm font-semibold text-gray-700">Privacy Policy</span>
             </div>
             <svg className="w-4 h-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
           </button>
           <button className="w-full px-6 py-4 flex items-center justify-between active:bg-gray-50 border-b border-gray-50">
             <div className="flex items-center gap-4">
               <span className="text-teal-500">💬</span>
               <span className="text-sm font-semibold text-gray-700">Contact Support</span>
             </div>
             <svg className="w-4 h-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
           </button>
           <button className="w-full px-6 py-4 flex items-center justify-between active:bg-gray-50 border-b border-gray-50">
             <div className="flex items-center gap-4">
               <span className="text-yellow-500">⭐</span>
               <span className="text-sm font-semibold text-gray-700">Rate the App</span>
             </div>
             <svg className="w-4 h-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
           </button>
           <button className="w-full px-6 py-4 flex items-center justify-between active:bg-gray-50">
             <div className="flex items-center gap-4">
               <span className="text-red-500">🚪</span>
               <span className="text-sm font-semibold text-gray-700">Logout</span>
             </div>
             <svg className="w-4 h-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
           </button>
        </div>
        
        <div className="mt-8 text-center text-gray-400 text-xs px-10">
          <p>Designed and developed for the community of Pallapatti. All rights reserved &copy; 2024</p>
        </div>
      </div>
      
      <BottomNav />
    </div>
  );
};

export default ProfileScreen;
