
import React from 'react';
import AppHeader from '../components/AppHeader';
import BottomNav from '../components/BottomNav';
import CategoryCard from '../components/CategoryCard';
import { CATEGORIES } from '../data';

const CategoriesScreen: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <AppHeader title="All Categories" />
      
      <div className="p-4">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="grid grid-cols-3 gap-y-8 gap-x-4">
            {CATEGORIES.map(cat => (
              <CategoryCard key={cat.id} category={cat} />
            ))}
          </div>
        </div>
      </div>
      
      <BottomNav />
    </div>
  );
};

export default CategoriesScreen;
