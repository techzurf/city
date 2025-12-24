
import React from 'react';
import { useNavigate } from 'react-router-dom';

interface SearchBarProps {
  placeholder?: string;
  readonly?: boolean;
}

const SearchBar: React.FC<SearchBarProps> = ({ placeholder = "Search people or businesses", readonly = false }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (readonly) {
      navigate('/search');
    }
  };

  return (
    <div className="px-4 py-2 bg-white">
      <div 
        onClick={handleClick}
        className="flex items-center bg-gray-100 rounded-xl px-4 py-3 border border-transparent focus-within:border-teal-500 transition-all cursor-text"
      >
        <svg className="w-5 h-5 text-gray-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          type="text"
          placeholder={placeholder}
          readOnly={readonly}
          className="bg-transparent border-none outline-none w-full text-sm text-gray-800 placeholder-gray-400"
        />
      </div>
    </div>
  );
};

export default SearchBar;
