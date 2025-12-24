
import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import AppHeader from '../components/AppHeader';
import ListingCard from '../components/ListingCard';
import { LISTINGS } from '../data';
import { Listing } from '../types';

const SearchResultsScreen: React.FC = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const initialCategory = searchParams.get('category') || '';
  
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Listing[]>(LISTINGS);

  useEffect(() => {
    let filtered = LISTINGS;
    
    if (initialCategory) {
      filtered = filtered.filter(l => l.category === initialCategory);
    }
    
    if (query) {
      const q = query.toLowerCase();
      filtered = filtered.filter(l => 
        l.name.toLowerCase().includes(q) || 
        l.category.toLowerCase().includes(q) ||
        l.address.toLowerCase().includes(q)
      );
    }
    
    setResults(filtered);
  }, [query, initialCategory]);

  return (
    <div className="min-h-screen bg-gray-50">
      <AppHeader title="Search Results" showBack />
      
      <div className="sticky top-[56px] bg-white border-b border-gray-100 z-40 p-3">
        <div className="flex items-center bg-gray-100 rounded-xl px-4 py-2 border border-teal-500">
          <svg className="w-5 h-5 text-teal-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, category or area..."
            className="bg-transparent border-none outline-none w-full text-sm text-gray-800"
          />
        </div>
      </div>

      <div className="p-4">
        {results.length > 0 ? (
          <div className="space-y-1">
            <p className="text-[10px] text-gray-400 font-bold uppercase mb-3 ml-1 tracking-widest">
              Found {results.length} listings
            </p>
            {results.map(listing => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center opacity-50">
            <span className="text-5xl mb-4">🔍</span>
            <p className="text-gray-600 font-medium">No results found for "{query || initialCategory}"</p>
            <p className="text-gray-400 text-xs mt-1">Try searching with different keywords</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchResultsScreen;
