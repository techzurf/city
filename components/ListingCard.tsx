
import React from 'react';
import { Listing } from '../types';
import { useNavigate } from 'react-router-dom';

interface ListingCardProps {
  listing: Listing;
}

const ListingCard: React.FC<ListingCardProps> = ({ listing }) => {
  const navigate = useNavigate();

  const handleCall = (e: React.MouseEvent) => {
    e.stopPropagation();
    window.location.href = `tel:${listing.phone}`;
  };

  return (
    <div 
      onClick={() => navigate(`/detail/${listing.id}`)}
      className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 mb-3 flex items-start active:bg-gray-50 transition-colors"
    >
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-1">
          <h3 className="font-bold text-gray-800 text-base">{listing.name}</h3>
          {listing.verified && (
            <svg className="w-4 h-4 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l5-5z" clipRule="evenodd" />
            </svg>
          )}
        </div>
        <p className="text-xs text-gray-500 mb-2 flex items-center">
          <span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded mr-2 uppercase tracking-wider font-bold text-[9px]">
            {listing.category}
          </span>
          {listing.rating && (
            <span className="flex items-center text-yellow-500">
              ★ {listing.rating}
            </span>
          )}
        </p>
        <p className="text-xs text-gray-400 line-clamp-1 italic">{listing.address}</p>
      </div>
      
      <button 
        onClick={handleCall}
        className="bg-teal-50 p-3 rounded-full text-teal-600 active:bg-teal-100 ml-2"
      >
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 005.47 5.47l.772-1.548a1 1 0 011.06-.539l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
        </svg>
      </button>
    </div>
  );
};

export default ListingCard;
