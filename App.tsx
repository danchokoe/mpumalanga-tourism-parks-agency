import React, { useState } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import ReserveCard from './components/ReserveCard';
import BookingForm from './components/BookingForm';
import PaymentModal from './components/PaymentModal';
import Footer from './components/Footer';
import { 
  AboutPage, 
  TendersPage, 
  TourGuidesPage, 
  EventsPage, 
  MediaPage,
  ConventionsPage,
  GetListedPage,
  GalleryPage,
  TariffsPage,
  ContactPage
} from './components/ContentPages';
import { RESERVES, ACTIVITIES } from './constants';
import { ViewState, Reserve, BookingData } from './types';
import { ArrowRight, Star, CheckCircle, Compass, Camera, Map, AlertTriangle } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('home');
  const [selectedReserve, setSelectedReserve] = useState<Reserve | null>(null);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [currentBooking, setCurrentBooking] = useState<BookingData | null>(null);

  // Helper to change view
  const handleViewChange = (view: ViewState) => {
    setCurrentView(view);
    setSelectedReserve(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Helper to open details (mock)
  const handleViewDetails = (reserve: Reserve) => {
    setSelectedReserve(reserve);
    setCurrentView('reserves');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBookingSubmit = (data: BookingData) => {
    if (!data.checkIn || !data.checkOut) {
        alert("Please select both check-in and check-out dates.");
        return;
    }
    setCurrentBooking(data);
    setIsPaymentOpen(true);
  };

  const handlePaymentComplete = () => {
      setIsPaymentOpen(false);
      setCurrentBooking(null);
      setSelectedReserve(null);
      alert("Success! Your booking has been confirmed. A receipt has been sent to your email.");
      window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderHome = () => (
    <>
      <Hero onBook={() => handleViewChange('reserves')} />
      
      {/* Travel Inspiration Section with Zig-Zag Divider */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            {/* Custom Divider */}
            <div className="flex items-center justify-center mb-12 opacity-50">
                <div className="h-px bg-brand-gold w-16 sm:w-32"></div>
                <div className="mx-4 text-brand-gold">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="mx-auto">
                        <path d="M12 2L2 22h20L12 2z" />
                    </svg>
                </div>
                <div className="h-px bg-brand-gold w-16 sm:w-32"></div>
            </div>

            <h2 className="text-4xl font-serif font-bold text-gray-900 mb-4 tracking-tight">Travel Inspiration</h2>
            <p className="max-w-2xl mx-auto text-lg text-gray-500 mb-16 font-light">
                Explore the hidden gems and iconic landmarks that make Mpumalanga the ultimate African destination.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="group relative overflow-hidden rounded-2xl h-96 cursor-pointer">
                    <img src="https://picsum.photos/600/800?random=88" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Adventure" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90"></div>
                    <div className="absolute bottom-8 left-8 text-left">
                        <span className="text-brand-gold text-xs font-bold uppercase tracking-widest mb-2 block">Adventure</span>
                        <h3 className="text-2xl font-bold text-white mb-2 font-serif">Winter Holidays in Mpumalanga</h3>
                        <div className="w-12 h-1 bg-brand-gold transform origin-left transition-all duration-300 group-hover:w-24"></div>
                    </div>
                </div>
                <div className="group relative overflow-hidden rounded-2xl h-96 cursor-pointer mt-0 md:-mt-8">
                     <img src="https://picsum.photos/600/800?random=89" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Culture" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90"></div>
                    <div className="absolute bottom-8 left-8 text-left">
                         <span className="text-brand-gold text-xs font-bold uppercase tracking-widest mb-2 block">Culture</span>
                        <h3 className="text-2xl font-bold text-white mb-2 font-serif">Mandela Month and History</h3>
                        <div className="w-12 h-1 bg-brand-gold transform origin-left transition-all duration-300 group-hover:w-24"></div>
                    </div>
                </div>
                <div className="group relative overflow-hidden rounded-2xl h-96 cursor-pointer">
                     <img src="https://picsum.photos/600/800?random=90" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Relaxation" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90"></div>
                    <div className="absolute bottom-8 left-8 text-left">
                         <span className="text-brand-gold text-xs font-bold uppercase tracking-widest mb-2 block">Relaxation</span>
                        <h3 className="text-2xl font-bold text-white mb-2 font-serif">Places to Visit this Summer</h3>
                        <div className="w-12 h-1 bg-brand-gold transform origin-left transition-all duration-300 group-hover:w-24"></div>
                    </div>
                </div>
            </div>
            
            <button className="mt-12 text-brand-green font-bold text-sm tracking-widest uppercase border-b-2 border-brand-green pb-1 hover:text-brand-gold hover:border-brand-gold transition-colors">
                View All Stories
            </button>
        </div>
      </section>

      {/* Featured Reserves */}
      <section className="py-24 bg-gray-50 relative">
        {/* Decorative background element */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gray-100/50 skew-x-12 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div className="max-w-2xl">
              <span className="text-brand-green font-bold uppercase tracking-widest text-xs mb-2 block">Destinations</span>
              <h2 className="text-4xl font-serif font-bold text-gray-900 leading-tight">Popular Nature Reserves</h2>
              <div className="h-1 w-20 bg-brand-gold mt-4 rounded-full"></div>
            </div>
            <button 
                onClick={() => handleViewChange('reserves')}
                className="hidden md:flex items-center text-gray-900 font-bold hover:text-brand-green transition-colors group">
              View All Reserves <ArrowRight className="ml-2 h-5 w-5 transform group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {RESERVES.slice(0, 3).map((reserve) => (
              <ReserveCard 
                key={reserve.id} 
                reserve={reserve} 
                onViewDetails={handleViewDetails} 
              />
            ))}
          </div>
          
           <div className="mt-12 md:hidden text-center">
             <button 
                onClick={() => handleViewChange('reserves')}
                className="inline-flex items-center text-brand-green font-bold hover:text-green-800 transition-colors">
              View All Reserves <ArrowRight className="ml-2 h-5 w-5" />
            </button>
           </div>
        </div>
      </section>

      {/* Activities Strip */}
      <section className="bg-brand-dark py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                 <div className="flex flex-col items-center text-center p-6 border border-gray-800 rounded-2xl hover:bg-gray-800/50 transition-colors group">
                     <div className="w-16 h-16 bg-brand-green/20 rounded-full flex items-center justify-center mb-4 group-hover:bg-brand-green group-hover:text-white text-brand-green transition-all">
                        <Camera className="h-8 w-8" />
                     </div>
                     <h3 className="text-lg font-bold mb-2">Safari Photography</h3>
                     <p className="text-sm text-gray-400">Capture the Big 5 in their natural habitat.</p>
                 </div>
                 <div className="flex flex-col items-center text-center p-6 border border-gray-800 rounded-2xl hover:bg-gray-800/50 transition-colors group">
                     <div className="w-16 h-16 bg-brand-green/20 rounded-full flex items-center justify-center mb-4 group-hover:bg-brand-green group-hover:text-white text-brand-green transition-all">
                        <Map className="h-8 w-8" />
                     </div>
                     <h3 className="text-lg font-bold mb-2">Panorama Route</h3>
                     <p className="text-sm text-gray-400">Scenic drives through breathtaking canyons.</p>
                 </div>
                 <div className="flex flex-col items-center text-center p-6 border border-gray-800 rounded-2xl hover:bg-gray-800/50 transition-colors group">
                     <div className="w-16 h-16 bg-brand-green/20 rounded-full flex items-center justify-center mb-4 group-hover:bg-brand-green group-hover:text-white text-brand-green transition-all">
                        <Compass className="h-8 w-8" />
                     </div>
                     <h3 className="text-lg font-bold mb-2">Hiking Trails</h3>
                     <p className="text-sm text-gray-400">Explore ancient paths and waterfalls.</p>
                 </div>
                 <div className="flex flex-col items-center text-center p-6 border border-gray-800 rounded-2xl hover:bg-gray-800/50 transition-colors group">
                     <div className="w-16 h-16 bg-brand-green/20 rounded-full flex items-center justify-center mb-4 group-hover:bg-brand-green group-hover:text-white text-brand-green transition-all">
                        <Star className="h-8 w-8" />
                     </div>
                     <h3 className="text-lg font-bold mb-2">Luxury Stays</h3>
                     <p className="text-sm text-gray-400">Experience world-class hospitality.</p>
                 </div>
             </div>
        </div>
      </section>
      
      {/* Call to Action - Revenue Collection Focus */}
      <section className="py-24 bg-brand-green relative overflow-hidden">
          <div className="absolute top-0 right-0 -mr-32 -mt-32 w-[600px] h-[600px] bg-brand-lightGreen rounded-full opacity-10 filter blur-[100px]"></div>
          <div className="absolute bottom-0 left-0 -ml-32 -mb-32 w-[600px] h-[600px] bg-brand-gold rounded-full opacity-10 filter blur-[100px]"></div>
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
              <span className="inline-block py-1 px-3 border border-white/20 rounded-full text-xs font-bold tracking-widest uppercase mb-6 bg-white/5 backdrop-blur-sm">Official Portal</span>
              <h2 className="text-4xl sm:text-5xl font-serif font-bold mb-8 leading-tight">Ready for your <span className="text-brand-gold">Adventure?</span></h2>
              <p className="text-xl text-green-100 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
                  Secure your accommodation, game drives, and activities online with our secure booking portal. Experience Mpumalanga seamlessly.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-6">
                  <button 
                    onClick={() => handleViewChange('reserves')}
                    className="bg-brand-gold text-brand-dark hover:bg-white px-10 py-4 rounded-full font-bold shadow-xl hover:shadow-2xl transition-all text-lg transform hover:-translate-y-1">
                      Start Booking
                  </button>
                  <button 
                    onClick={() => handleViewChange('corporate')}
                    className="bg-transparent border-2 border-white/30 text-white px-10 py-4 rounded-full font-bold hover:bg-white hover:text-brand-green transition-all text-lg backdrop-blur-sm">
                      Corporate Info
                  </button>
              </div>
          </div>
      </section>
    </>
  );

  const renderReserves = () => (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="bg-brand-dark text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-5xl font-serif font-bold mb-4">Our Nature Reserves</h1>
          <p className="text-xl text-gray-300 max-w-2xl font-light">Choose from a variety of landscapes, from the iconic Blyde River Canyon to the serene Loskop Dam.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-20">
        {/* Detail View Overlay (Mock) */}
        {selectedReserve && (
             <div className="bg-white rounded-2xl shadow-2xl p-8 mb-16 animate-fade-in-up">
                <div className="flex justify-between items-start mb-8 border-b border-gray-100 pb-6">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                             <h2 className="text-3xl font-serif font-bold text-gray-900">{selectedReserve.name}</h2>
                             <span className="bg-brand-green/10 text-brand-green text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">{selectedReserve.category}</span>
                        </div>
                    </div>
                    <button 
                        onClick={() => setSelectedReserve(null)}
                        className="text-gray-400 hover:text-gray-900 font-bold text-sm">
                        CLOSE
                    </button>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    <div>
                        <div className="rounded-xl overflow-hidden h-80 mb-6 shadow-lg">
                             <img src={selectedReserve.imageUrl} alt={selectedReserve.name} className="w-full h-full object-cover"/>
                        </div>
                        <h4 className="font-bold text-gray-900 mb-4 text-lg">About this Reserve</h4>
                        <p className="text-gray-600 mb-8 leading-relaxed">{selectedReserve.description}</p>
                        
                        <h4 className="font-bold text-gray-900 mb-4 text-lg">Available Facilities</h4>
                        <div className="grid grid-cols-2 gap-3">
                            {selectedReserve.facilities.map(f => (
                                <div key={f} className="flex items-center text-sm text-gray-600 bg-gray-50 p-3 rounded-lg border border-gray-100">
                                    <CheckCircle className="h-4 w-4 text-brand-gold mr-3" /> {f}
                                </div>
                            ))}
                        </div>
                    </div>
                    
                    {/* Booking Form Component */}
                    <div className="bg-gray-50 p-8 rounded-2xl border border-gray-200">
                        <BookingForm 
                            reserveName={selectedReserve.name} 
                            onSubmit={handleBookingSubmit} 
                        />
                    </div>
                </div>
             </div>
        )}

        {/* List of Reserves */}
        {!selectedReserve && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {RESERVES.map((reserve) => (
                <ReserveCard 
                key={reserve.id} 
                reserve={reserve} 
                onViewDetails={handleViewDetails} 
                />
            ))}
            </div>
        )}
      </div>
    </div>
  );

  const renderCorporate = () => (
      <div className="min-h-screen bg-white">
          <div className="bg-gray-900 text-white py-24 relative overflow-hidden">
             <div className="absolute inset-0 bg-brand-green opacity-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-green-900 via-gray-900 to-gray-900"></div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                <span className="text-brand-gold font-bold tracking-widest uppercase text-xs mb-4 block">Business & Trade</span>
                <h1 className="text-5xl font-serif font-bold mb-6">Corporate & Tenders</h1>
                <p className="text-xl text-gray-400 max-w-2xl mx-auto font-light">Official information for suppliers, investors, and prospective employees of the MTPA.</p>
            </div>
          </div>
          <div className="max-w-4xl mx-auto px-4 py-20">
              <div className="prose prose-lg mx-auto text-gray-600">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6 font-serif">Procurement & Supply Chain Management</h3>
                  <p className="mb-8 leading-relaxed">
                      The Mpumalanga Tourism and Parks Agency is committed to fair, equitable, transparent, competitive, and cost-effective procurement processes. 
                      All active tenders are listed on our portal in accordance with the PFMA.
                  </p>
                  
                  <div className="bg-white border border-gray-200 shadow-xl rounded-2xl p-8 my-10 relative overflow-hidden">
                      <div className="absolute top-0 left-0 w-2 h-full bg-brand-gold"></div>
                      <span className="bg-red-100 text-red-600 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider mb-2 inline-block">Closing Soon</span>
                      <h4 className="font-bold text-xl text-gray-900 mb-2">Website Development & Revenue Collection System</h4>
                      <p className="text-sm text-gray-500 mb-6 font-mono">Ref: MTPA/20252026/COR/01</p>
                      
                      <div className="flex items-center text-sm text-gray-600 mb-6 bg-gray-50 p-4 rounded-lg">
                          <span className="font-bold mr-2">Closing Date:</span> 06 February 2026 @ 11H00 AM
                      </div>
                      
                      <button className="text-white bg-brand-green hover:bg-green-800 px-6 py-3 rounded-lg font-bold text-sm transition-colors shadow-md">
                          Download Tender Document (PDF)
                      </button>
                  </div>

                  <h3 className="text-2xl font-bold text-gray-900 mb-6 mt-12 font-serif">Conference & Banqueting</h3>
                  <p className="leading-relaxed">
                      We offer world-class conference facilities integrated with our nature reserves. 
                      Perfect for corporate retreats, strategy sessions, and team building. Contact our events team for bespoke packages.
                  </p>
              </div>
          </div>
      </div>
  );

  return (
    <div className="flex flex-col min-h-screen font-sans text-gray-900 bg-white">
      <Navigation currentView={currentView} onChangeView={handleViewChange} />
      
      <main className="flex-grow">
        {currentView === 'home' && renderHome()}
        {currentView === 'reserves' && renderReserves()}
        {currentView === 'activities' && renderReserves()}
        {currentView === 'corporate' && renderCorporate()}
        {currentView === 'guides' && <TourGuidesPage />} {/* Mapped 'Plan Your Trip' to Guides/Info in Nav */}
        
        {/* New Page Views */}
        {currentView === 'about' && <AboutPage />}
        {currentView === 'tenders' && <TendersPage />}
        {currentView === 'events' && <EventsPage />}
        {currentView === 'media' && <MediaPage />}
        {currentView === 'conventions' && <ConventionsPage />}
        {currentView === 'get-listed' && <GetListedPage />}
        {currentView === 'gallery' && <GalleryPage />}
        {currentView === 'tariffs' && <TariffsPage />}
        {currentView === 'contact' && <ContactPage />}
      </main>

      <Footer onChangeView={handleViewChange} />
      
      {/* Global Payment Modal */}
      <PaymentModal 
        isOpen={isPaymentOpen} 
        onClose={() => setIsPaymentOpen(false)} 
        bookingData={currentBooking} 
        onPaymentComplete={handlePaymentComplete}
      />

      {/* Demo Notice Banner */}
      <div className="fixed bottom-0 inset-x-0 z-[100] bg-red-600 text-white text-center py-2 px-4 shadow-lg-up flex items-center justify-center gap-2">
        <AlertTriangle className="h-4 w-4" />
        <span className="text-xs font-bold uppercase tracking-[0.1em]">
          Demo Site - For Testing Purposes Only - Not an Official Government Portal
        </span>
      </div>
    </div>
  );
};

export default App;