import React, { useState, useEffect } from 'react';
import { Search, Calendar, Users, ChevronDown, Sun, Cloud, CloudRain, CloudLightning, Snowflake } from 'lucide-react';

interface HeroProps {
    onBook: () => void;
}

const Hero: React.FC<HeroProps> = ({ onBook }) => {
  const [weather, setWeather] = useState<{ temp: number; code: number } | null>(null);

  useEffect(() => {
    // Fetch weather for Mbombela (Mpumalanga capital)
    // Latitude: -25.4753, Longitude: 30.9694
    fetch('https://api.open-meteo.com/v1/forecast?latitude=-25.4753&longitude=30.9694&current_weather=true')
      .then(res => res.json())
      .then(data => {
        if (data.current_weather) {
            setWeather({
                temp: Math.round(data.current_weather.temperature),
                code: data.current_weather.weathercode
            });
        }
      })
      .catch(err => console.error("Failed to fetch weather", err));
  }, []);

  const getWeatherIcon = (code: number) => {
    // WMO Weather interpretation codes (WW)
    if (code === 0) return <Sun className="h-8 w-8 text-brand-gold animate-pulse" />;
    if (code >= 1 && code <= 3) return <Cloud className="h-8 w-8 text-gray-200" />;
    if (code >= 45 && code <= 48) return <Cloud className="h-8 w-8 text-gray-400" />;
    if (code >= 51 && code <= 67) return <CloudRain className="h-8 w-8 text-blue-300" />;
    if (code >= 71 && code <= 77) return <Snowflake className="h-8 w-8 text-white" />;
    if (code >= 80 && code <= 82) return <CloudRain className="h-8 w-8 text-blue-400" />;
    if (code >= 95 && code <= 99) return <CloudLightning className="h-8 w-8 text-yellow-300" />;
    return <Sun className="h-8 w-8 text-brand-gold" />;
  };

  const getWeatherDescription = (code: number) => {
    if (code === 0) return "Sunny";
    if (code >= 1 && code <= 3) return "Partly Cloudy";
    if (code >= 51 && code <= 67) return "Rainy";
    if (code >= 95) return "Stormy";
    return "Mpumalanga";
  };

  return (
    <div className="relative bg-gray-900 min-h-[85vh] flex flex-col justify-center overflow-hidden">
      {/* Background Image with Parallax-like fix */}
      <div className="absolute inset-0 z-0">
        <img
          className="w-full h-full object-cover"
          src="https://picsum.photos/1920/1080?random=10"
          alt="Mpumalanga Landscape"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/95 via-gray-900/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-90" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-40 w-full">
        
        {/* Weather Widget - Positioned Absolute on Desktop, Relative on Mobile */}
        <div className="absolute top-10 right-4 lg:right-8 hidden md:flex flex-col items-end animate-fade-in-up delay-300">
             {weather ? (
                <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl flex items-center space-x-4 shadow-xl">
                    <div>
                        {getWeatherIcon(weather.code)}
                    </div>
                    <div className="text-right">
                        <div className="text-3xl font-bold text-white leading-none">{weather.temp}°C</div>
                        <div className="text-xs text-gray-300 font-medium uppercase tracking-wider mt-1">Mbombela • {getWeatherDescription(weather.code)}</div>
                    </div>
                </div>
             ) : (
                <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl flex items-center space-x-4 shadow-xl">
                    <div className="h-8 w-8 bg-white/20 rounded-full animate-pulse"></div>
                    <div className="space-y-2">
                        <div className="h-4 w-12 bg-white/20 rounded animate-pulse"></div>
                        <div className="h-2 w-20 bg-white/20 rounded animate-pulse"></div>
                    </div>
                </div>
             )}
        </div>

        <div className="max-w-3xl animate-fade-in-up">
            <div className="flex items-center space-x-4 mb-6">
                 <span className="inline-block py-1 px-3 rounded bg-brand-gold/20 text-brand-gold text-xs font-bold tracking-widest uppercase border border-brand-gold/30">
                    South Africa
                </span>
                {/* Mobile Weather Display */}
                {weather && (
                    <div className="md:hidden flex items-center space-x-2 text-white/80">
                        {getWeatherIcon(weather.code)}
                        <span className="font-bold">{weather.temp}°C</span>
                    </div>
                )}
            </div>
           
            <h1 className="text-5xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl mb-6 leading-tight drop-shadow-lg">
            The Place of the <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold to-yellow-200">Rising Sun</span>
            </h1>
            <p className="mt-6 text-xl text-gray-200 max-w-2xl font-light leading-relaxed">
            Discover a land of ancient mountains, panoramic passes, and the wild heart of the bushveld. 
            Mpumalanga offers an unforgettable escape into nature's most spectacular theatre.
            </p>
            
            <div className="mt-10 flex flex-wrap gap-4">
                <button 
                    onClick={onBook}
                    className="bg-brand-green hover:bg-green-800 text-white px-8 py-4 rounded-full font-bold shadow-lg hover:shadow-green-900/50 transition-all transform hover:-translate-y-1">
                    Plan Your Trip
                </button>
                <button className="bg-transparent border-2 border-white/30 text-white hover:bg-white hover:text-brand-dark px-8 py-4 rounded-full font-bold transition-all backdrop-blur-sm">
                    Watch Video
                </button>
            </div>
        </div>
      </div>

      {/* Booking Widget (Floating) */}
      <div className="absolute bottom-0 left-0 right-0 z-20 translate-y-1/2 px-4">
        <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-2xl p-1 md:p-2 border border-gray-100">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
                <div className="relative p-3 hover:bg-gray-50 rounded-lg transition-colors group">
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Where to?</label>
                    <div className="flex items-center">
                        <Search className="h-5 w-5 text-brand-green mr-3 group-hover:scale-110 transition-transform" />
                        <select className="w-full bg-transparent font-bold text-gray-800 outline-none text-sm cursor-pointer appearance-none">
                            <option>All Reserves</option>
                            <option>Blyde River Canyon</option>
                            <option>Manyeleti</option>
                            <option>Loskop Dam</option>
                        </select>
                        <ChevronDown className="h-4 w-4 text-gray-400" />
                    </div>
                </div>
                <div className="relative p-3 hover:bg-gray-50 rounded-lg transition-colors border-t md:border-t-0 md:border-l border-gray-100 group">
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">When?</label>
                    <div className="flex items-center">
                        <Calendar className="h-5 w-5 text-brand-green mr-3 group-hover:scale-110 transition-transform" />
                        <input type="date" className="w-full bg-transparent font-bold text-gray-800 outline-none text-sm cursor-pointer" />
                    </div>
                </div>
                <div className="relative p-3 hover:bg-gray-50 rounded-lg transition-colors border-t md:border-t-0 md:border-l border-gray-100 group">
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Who?</label>
                    <div className="flex items-center">
                        <Users className="h-5 w-5 text-brand-green mr-3 group-hover:scale-110 transition-transform" />
                        <select className="w-full bg-transparent font-bold text-gray-800 outline-none text-sm cursor-pointer appearance-none">
                            <option>2 Guests</option>
                            <option>Family (4)</option>
                            <option>Large Group</option>
                        </select>
                        <ChevronDown className="h-4 w-4 text-gray-400" />
                    </div>
                </div>
                <div className="p-1">
                    <button 
                        onClick={onBook}
                        className="w-full h-full bg-brand-gold hover:bg-yellow-600 text-white font-bold py-3 rounded-lg transition-colors uppercase tracking-widest text-xs shadow-md">
                        Check Availability
                    </button>
                </div>
            </div>
        </div>
      </div>

      {/* Geometric Bottom Divider - The "Mountain" Look */}
      <div className="absolute bottom-0 left-0 right-0 z-10 pointer-events-none">
         <svg className="fill-current text-white" viewBox="0 0 1440 120" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
             <path d="M0,120 L0,60 L280,120 L560,40 L840,120 L1120,60 L1440,120 L1440,120 Z" fill="white"/>
             <path d="M0,120 L0,90 L280,120 L560,90 L840,120 L1120,90 L1440,120 L1440,120 Z" fill="#F3F4F6" opacity="0.3"/>
         </svg>
      </div>
    </div>
  );
};

export default Hero;