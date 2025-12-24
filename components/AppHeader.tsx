
import React from 'react';
import { useNavigate } from 'react-router-dom';

interface AppHeaderProps {
  title?: string;
  showBack?: boolean;
}

const AppHeader: React.FC<AppHeaderProps> = ({ title = "Pallapatti App", showBack = false }) => {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100 px-4 py-3 flex items-center shadow-sm">
      {showBack && (
        <button 
          onClick={() => navigate(-1)}
          className="mr-3 p-1 active:bg-gray-100 rounded-full transition-colors"
        >
          <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </button>
      )}
      <h1 className="text-xl font-bold text-teal-600 flex-1">{title}</h1>
      <div className="flex gap-2">
        <button className="p-2 active:bg-gray-100 rounded-full">
          <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
        </button>
      </div>
    </header>
  );
};

export default AppHeader;
