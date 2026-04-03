import { useState } from "react";
import { VenuesSection } from "../components/venues-section";
import { WorkInProgress } from "../components/work-in-progress";
import { motion, AnimatePresence } from "motion/react";
import { MapPin, Navigation, Search, CheckCircle2 } from "lucide-react";

const CITIES = [
  "Mumbai",
  "Delhi NCR",
  "Bengaluru",
  "Hyderabad",
  "Pune",
  "Chennai",
];

export function Venues() {
  const [location, setLocation] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLocating, setIsLocating] = useState(false);

  const filteredCities = CITIES.filter(c => 
    c.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDetectLocation = () => {
    setIsLocating(true);
    // Simulate location detection delay
    setTimeout(() => {
      setLocation("Mumbai");
      setIsLocating(false);
    }, 1500);
  };

  return (
    <main className="w-full pt-24 min-h-screen">
      <h1 className="sr-only">Explore sports venues and turfs</h1>
      <AnimatePresence mode="wait">
        {!location ? (
          <motion.div
            key="location-prompt"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
            transition={{ duration: 0.5 }}
            className="max-w-xl mx-auto px-6 pt-20"
          >
            <div className="relative bg-[#111] border border-[#39ff14]/30 rounded-3xl p-8 md:p-10 shadow-[0_0_50px_rgba(57,255,20,0.1)] overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#39ff14]/5 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2" />
              
              <div className="relative z-10 text-center mb-8">
                <div className="w-16 h-16 bg-[#39ff14]/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-[#39ff14]/30">
                  <MapPin className="w-8 h-8 text-[#39ff14]" />
                </div>
                <h2 className="text-3xl font-bold text-white mb-3">Where are you playing?</h2>
                <p className="text-white/60 text-sm">Select your location to find the best premium turfs near you</p>
              </div>

              <div className="space-y-6 relative z-10">
                <button 
                  onClick={handleDetectLocation}
                  disabled={isLocating}
                  className="w-full flex items-center justify-center gap-3 py-4 rounded-xl bg-[#39ff14]/10 text-[#39ff14] border border-[#39ff14]/30 hover:bg-[#39ff14]/20 transition-all font-semibold tracking-wide disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLocating ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    >
                      <Navigation className="w-5 h-5" />
                    </motion.div>
                  ) : (
                    <Navigation className="w-5 h-5" />
                  )}
                  {isLocating ? "Detecting Location..." : "Detect Current Location"}
                </button>

                <div className="relative flex items-center py-2">
                  <div className="flex-grow border-t border-white/10"></div>
                  <span className="flex-shrink-0 mx-4 text-white/40 text-xs uppercase tracking-widest">or search manually</span>
                  <div className="flex-grow border-t border-white/10"></div>
                </div>

                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                  <input
                    type="text"
                    placeholder="Search for your city..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full h-14 pl-12 pr-4 bg-black/50 border border-white/10 text-white rounded-xl focus:border-[#39ff14] focus:ring-1 focus:ring-[#39ff14]/50 transition-all placeholder:text-white/30"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3 max-h-[200px] overflow-y-auto pr-2 [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:bg-white/10 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-white/20">
                  {filteredCities.map(city => (
                    <motion.button
                      key={city}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setLocation(city)}
                      className="flex items-center justify-between p-4 rounded-xl border border-white/10 bg-white/5 hover:border-[#39ff14]/50 hover:bg-[#39ff14]/5 transition-all group"
                    >
                      <span className="text-white/80 group-hover:text-white font-medium">{city}</span>
                      <MapPin className="w-4 h-4 text-white/30 group-hover:text-[#39ff14]" />
                    </motion.button>
                  ))}
                  {filteredCities.length === 0 && (
                    <div className="col-span-2 text-center py-4 text-white/40 text-sm">
                      No cities found.
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="venues-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="container mx-auto px-6 mb-8 flex justify-between items-center bg-white/5 border border-white/10 py-4 px-6 rounded-2xl backdrop-blur-md">
              <div className="flex items-center gap-3 text-white">
                <MapPin className="text-[#39ff14] w-5 h-5" />
                <span className="font-medium tracking-wide">Showing turfs in <span className="text-[#39ff14] font-bold">{location}</span></span>
              </div>
              <button 
                onClick={() => setLocation(null)}
                className="text-sm text-white/50 hover:text-white transition-colors underline underline-offset-4"
              >
                Change Location
              </button>
            </div>
            
            {/* We reuse the venues section for the real content we have */}
            <VenuesSection />
            
            {/* We show work in progress for the rest of the standalone venues page */}
            <div className="mt-12 pb-24">
              <WorkInProgress 
                title="More Venues Coming Soon" 
                subtitle={`We are actively onboarding premium sports facilities in ${location} and across the country.`} 
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
