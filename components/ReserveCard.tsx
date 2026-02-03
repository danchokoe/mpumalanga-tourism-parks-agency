import React from 'react';
import { Reserve } from '../types';
import { MapPin, Info, ArrowRight, Star } from 'lucide-react';

interface ReserveCardProps {
  reserve: Reserve;
  onViewDetails: (reserve: Reserve) => void;
}

const ReserveCard: React.FC<ReserveCardProps> = ({ reserve, onViewDetails }) => {
  return (
    <div className="group flex flex-col bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 h-full">
      <div className="relative h-72 overflow-hidden">
        <img
          src={reserve.imageUrl}
          alt={reserve.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
        
        <div className="absolute top-4 right-4">
            <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-white shadow-sm ${
                reserve.status === 'Open' ? 'bg-brand-green' : 'bg-brand-gold'
            }`}>
                {reserve.status}
            </span>
        </div>
        
        <div className="absolute bottom-4 left-4 text-white">
             <div className="flex items-center text-xs font-bold uppercase tracking-wider mb-1 text-brand-gold">
                <MapPin className="h-3 w-3 mr-1" />
                {reserve.category}
            </div>
             <h3 className="text-xl font-serif font-bold text-white drop-shadow-md">{reserve.name}</h3>
        </div>
      </div>
      
      <div className="flex-1 p-6 flex flex-col">
        <div className="flex items-center mb-4">
            {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className="h-3 w-3 text-brand-gold fill-current" />
            ))}
            <span className="text-xs text-gray-400 ml-2">(4.8/5)</span>
        </div>

        <p className="text-gray-600 mb-6 flex-1 text-sm leading-relaxed line-clamp-3">{reserve.description}</p>
        
        <div className="mb-6">
            <div className="flex flex-wrap gap-2">
                {reserve.facilities.slice(0, 3).map((facility, idx) => (
                    <span key={idx} className="bg-gray-50 text-gray-600 text-xs px-3 py-1.5 rounded-full font-medium border border-gray-200">
                        {facility}
                    </span>
                ))}
            </div>
        </div>

        <button 
            onClick={() => onViewDetails(reserve)}
            className="w-full bg-white text-brand-green border-2 border-brand-green hover:bg-brand-green hover:text-white px-4 py-3 rounded-xl font-bold transition-colors duration-300 flex items-center justify-center text-sm uppercase tracking-wide">
          Check Rates <ArrowRight className="h-4 w-4 ml-2" />
        </button>
      </div>
    </div>
  );
};

export default ReserveCard;