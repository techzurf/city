
import React from 'react';
import { useParams } from 'react-router-dom';
import AppHeader from '../components/AppHeader';
import { LISTINGS } from '../data';

const DetailScreen: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const listing = LISTINGS.find(l => l.id === id);

  if (!listing) {
    return (
      <div className="min-h-screen bg-white">
        <AppHeader showBack title="Not Found" />
        <div className="p-10 text-center">Listing not found</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <AppHeader showBack title={listing.name} />
      
      <div className="relative h-48 bg-teal-100 flex items-center justify-center">
        <span className="text-7xl opacity-50">🏢</span>
        <div className="absolute bottom-4 left-4">
           <span className="bg-teal-600 text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-lg uppercase tracking-widest">
             {listing.category}
           </span>
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{listing.name}</h1>
            <div className="flex items-center gap-1 mt-1">
              {listing.verified && (
                <span className="text-blue-500 flex items-center text-xs font-semibold">
                   <svg className="w-4 h-4 mr-0.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l5-5z" clipRule="evenodd" /></svg>
                   Verified Business
                </span>
              )}
            </div>
          </div>
          {listing.rating && (
            <div className="bg-yellow-50 text-yellow-700 px-3 py-1 rounded-xl font-bold text-sm border border-yellow-100 flex items-center">
              ★ {listing.rating}
            </div>
          )}
        </div>

        <div className="space-y-6">
          <section>
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Description</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              {listing.description || "Welcome to our establishment. We provide high-quality services to the local community of Pallapatti. Please contact us for more information."}
            </p>
          </section>

          <section>
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Contact Details</h3>
            <div className="bg-gray-50 rounded-2xl p-4 space-y-4">
              <div className="flex items-start gap-4">
                <div className="bg-white p-2 rounded-lg shadow-sm">
                  <svg className="w-5 h-5 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-medium">Address</p>
                  <p className="text-sm text-gray-800">{listing.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-white p-2 rounded-lg shadow-sm">
                  <svg className="w-5 h-5 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-medium">Mobile</p>
                  <p className="text-sm text-gray-800 font-bold">{listing.phone}</p>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Location</h3>
            <div className="h-40 bg-gray-200 rounded-2xl overflow-hidden flex items-center justify-center text-gray-400 border border-gray-100">
               <div className="text-center">
                 <p className="text-[10px] font-bold uppercase mb-1">Map View Unavailable</p>
                 <p className="text-[9px]">Click button below for Directions</p>
               </div>
            </div>
          </section>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100 flex gap-3">
        <button 
          onClick={() => window.location.href = `tel:${listing.phone}`}
          className="flex-1 bg-teal-600 text-white font-bold py-4 rounded-2xl shadow-lg active:scale-95 transition-all flex items-center justify-center gap-2"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 005.47 5.47l.772-1.548a1 1 0 011.06-.539l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" /></svg>
          CALL NOW
        </button>
        <button className="bg-teal-50 text-teal-600 p-4 rounded-2xl active:bg-teal-100 shadow-sm">
           <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" /></svg>
        </button>
      </div>
      <div className="h-24"></div>
    </div>
  );
};

export default DetailScreen;
