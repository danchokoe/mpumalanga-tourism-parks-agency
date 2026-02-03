import React, { useState } from 'react';
import { DollarSign, Loader } from 'lucide-react';
import { BookingData } from '../types';

interface BookingFormProps {
  reserveName: string;
  onSubmit: (data: BookingData) => void;
}

const BookingForm: React.FC<BookingFormProps> = ({ reserveName, onSubmit }) => {
  const [isChecking, setIsChecking] = useState(false);
  const [formData, setFormData] = useState({
    checkIn: '',
    checkOut: '',
    guests: 2,
    accommodationType: 'Standard Chalet'
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsChecking(true);
    
    // Simulate a brief network check for availability
    setTimeout(() => {
      setIsChecking(false);
      onSubmit({
        location: reserveName,
        checkIn: formData.checkIn,
        checkOut: formData.checkOut,
        guests: Number(formData.guests),
        accommodationType: formData.accommodationType
      });
    }, 800);
  };

  return (
    <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
      <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
        <DollarSign className="h-5 w-5 text-brand-green mr-2"/>
        Rates & Availability
      </h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="checkIn" className="block text-sm font-medium text-gray-700">Check In</label>
          <input
            type="date"
            name="checkIn"
            id="checkIn"
            required
            value={formData.checkIn}
            onChange={handleChange}
            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-brand-green focus:border-brand-green sm:text-sm p-2 border"
          />
        </div>
        
        <div>
          <label htmlFor="checkOut" className="block text-sm font-medium text-gray-700">Check Out</label>
          <input
            type="date"
            name="checkOut"
            id="checkOut"
            required
            value={formData.checkOut}
            onChange={handleChange}
            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-brand-green focus:border-brand-green sm:text-sm p-2 border"
          />
        </div>

        <div>
          <label htmlFor="guests" className="block text-sm font-medium text-gray-700">Guests</label>
          <input
            type="number"
            name="guests"
            id="guests"
            min={1}
            max={20}
            required
            value={formData.guests}
            onChange={handleChange}
            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-brand-green focus:border-brand-green sm:text-sm p-2 border"
          />
        </div>

        <div>
          <label htmlFor="accommodationType" className="block text-sm font-medium text-gray-700">Accommodation Type</label>
          <select
            name="accommodationType"
            id="accommodationType"
            value={formData.accommodationType}
            onChange={handleChange}
            className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-brand-green focus:border-brand-green sm:text-sm rounded-md border"
          >
            <option value="Standard Chalet">Standard Chalet</option>
            <option value="Luxury Guesthouse">Luxury Guesthouse</option>
            <option value="Camping Site">Camping Site</option>
            <option value="Dormitory">Dormitory</option>
          </select>
        </div>

        <div className="pt-4">
          <button
            type="submit"
            disabled={isChecking}
            className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-brand-green hover:bg-green-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-green transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {isChecking ? (
              <>
                <Loader className="animate-spin -ml-1 mr-2 h-4 w-4" />
                Checking Availability...
              </>
            ) : (
              'Check Availability'
            )}
          </button>
        </div>
        <p className="text-xs text-gray-500 text-center mt-2">
          * Conservation fees are payable at the gate.
        </p>
      </form>
    </div>
  );
};

export default BookingForm;