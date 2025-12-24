
import React from 'react';
import { Category } from '../types';
import { useNavigate } from 'react-router-dom';

interface CategoryCardProps {
  category: Category;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ category }) => {
  const navigate = useNavigate();

  return (
    <div 
      onClick={() => navigate(`/search?category=${category.id}`)}
      className="flex flex-col items-center justify-center space-y-1.5 active:scale-90 transition-transform cursor-pointer"
    >
      <div className={`w-12 h-12 rounded-[18px] ${category.color} flex items-center justify-center shadow-sm`}>
        <span className="text-xl">{category.icon}</span>
      </div>
      <span className="text-[10px] font-bold text-gray-700 text-center leading-tight px-1">
        {category.name}
      </span>
    </div>
  );
};

export default CategoryCard;
