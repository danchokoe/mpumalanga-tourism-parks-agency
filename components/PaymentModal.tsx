import React, { useState, useEffect } from 'react';
import { X, Lock, CreditCard, Calendar, MapPin, Users, CheckCircle, Loader } from 'lucide-react';
import { BookingData } from '../types';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  bookingData: BookingData | null;
  onPaymentComplete: () => void;
}

const PaymentModal: React.FC<PaymentModalProps> = ({ isOpen, onClose, bookingData, onPaymentComplete }) => {
  const [step, setStep] = useState<'summary' | 'processing' | 'success'>('summary');
  const [totalPrice, setTotalPrice] = useState(0);
  const [nights, setNights] = useState(0);

  // Mock pricing logic based on accommodation type
  const getPricePerNight = (type?: string) => {
    switch (type) {
      case 'Luxury Guesthouse': return 2500;
      case 'Standard Chalet': return 1250;
      case 'Dormitory': return 450;
      case 'Camping Site': return 280;
      default: return 1000;
    }
  };

  useEffect(() => {
    if (bookingData && isOpen) {
      const start = new Date(bookingData.checkIn);
      const end = new Date(bookingData.checkOut);
      const diffTime = Math.abs(end.getTime() - start.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1; // Minimum 1 night
      
      setNights(diffDays);
      setTotalPrice(diffDays * getPricePerNight(bookingData.accommodationType));
      setStep('summary');
    }
  }, [bookingData, isOpen]);

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('processing');
    
    // Simulate API call
    setTimeout(() => {
      setStep('success');
      setTimeout(() => {
        onPaymentComplete();
      }, 2000);
    }, 2000);
  };

  if (!isOpen || !bookingData) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
        <div className="fixed inset-0 transition-opacity" aria-hidden="true">
          <div className="absolute inset-0 bg-gray-900 opacity-75" onClick={onClose}></div>
        </div>

        <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

        <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg w-full">
          
          {/* Header */}
          <div className="bg-brand-green px-4 py-3 sm:px-6 flex justify-between items-center">
            <h3 className="text-lg leading-6 font-medium text-white flex items-center">
              <Lock className="h-5 w-5 mr-2" /> Secure Booking
            </h3>
            <button onClick={onClose} className="text-green-200 hover:text-white">
              <X className="h-6 w-6" />
            </button>
          </div>

          {step === 'processing' && (
            <div className="p-10 flex flex-col items-center justify-center text-center">
              <Loader className="h-12 w-12 text-brand-gold animate-spin mb-4" />
              <h3 className="text-xl font-bold text-gray-900">Processing Payment...</h3>
              <p className="text-gray-500 mt-2">Please do not close this window.</p>
            </div>
          )}

          {step === 'success' && (
            <div className="p-10 flex flex-col items-center justify-center text-center">
              <div className="h-16 w-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <CheckCircle className="h-10 w-10 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Booking Confirmed!</h3>
              <p className="text-gray-500 mt-2">A confirmation email has been sent to you.</p>
            </div>
          )}

          {step === 'summary' && (
            <div className="px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
              
              {/* Booking Summary */}
              <div className="bg-gray-50 rounded-lg p-4 mb-6 border border-gray-200">
                <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">Order Summary</h4>
                <div className="space-y-2 text-sm text-gray-700">
                  <div className="flex items-center">
                    <MapPin className="h-4 w-4 mr-2 text-brand-gold" />
                    <span className="font-semibold">{bookingData.location}</span>
                  </div>
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-2 text-brand-gold" />
                    <span>{bookingData.checkIn} to {bookingData.checkOut} ({nights} nights)</span>
                  </div>
                  <div className="flex items-center">
                    <Users className="h-4 w-4 mr-2 text-brand-gold" />
                    <span>{bookingData.guests} Guests • {bookingData.accommodationType}</span>
                  </div>
                </div>
                <div className="mt-4 pt-3 border-t border-gray-200 flex justify-between items-center">
                  <span className="font-bold text-gray-900">Total Due</span>
                  <span className="text-2xl font-bold text-brand-green">R {totalPrice.toLocaleString()}</span>
                </div>
              </div>

              {/* Payment Form */}
              <form onSubmit={handlePay}>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Cardholder Name</label>
                    <input type="text" required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-brand-green focus:border-brand-green sm:text-sm" placeholder="John Doe" />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Card Number</label>
                    <div className="mt-1 relative rounded-md shadow-sm">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <CreditCard className="h-4 w-4 text-gray-400" />
                      </div>
                      <input type="text" required maxLength={19} className="focus:ring-brand-green focus:border-brand-green block w-full pl-10 sm:text-sm border-gray-300 rounded-md py-2 px-3 border" placeholder="0000 0000 0000 0000" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Expiry Date</label>
                      <input type="text" required maxLength={5} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-brand-green focus:border-brand-green sm:text-sm" placeholder="MM/YY" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">CVV</label>
                      <div className="mt-1 relative rounded-md shadow-sm">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <Lock className="h-4 w-4 text-gray-400" />
                        </div>
                         <input type="text" required maxLength={3} className="focus:ring-brand-green focus:border-brand-green block w-full pl-10 sm:text-sm border-gray-300 rounded-md py-2 px-3 border" placeholder="123" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <button
                    type="submit"
                    className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-brand-green hover:bg-green-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-green font-bold transition-colors"
                  >
                    Pay R {totalPrice.toLocaleString()}
                  </button>
                  <p className="mt-3 text-center text-xs text-gray-500 flex justify-center items-center">
                    <Lock className="h-3 w-3 mr-1" /> Payments are secure and encrypted.
                  </p>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;