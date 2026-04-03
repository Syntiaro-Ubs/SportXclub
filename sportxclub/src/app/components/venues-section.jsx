import { motion, AnimatePresence } from "motion/react";
import { TurfCard } from "./turf-card";
import { useState, useMemo } from "react";
import { BookingDialog } from "./booking-dialog";
import { ScrollSection } from "./scroll-section";
import { Search, MapPin, Filter } from "lucide-react";

const categories = ["All", "Football", "Cricket", "Basketball", "Tennis", "Badminton", "Volleyball"];

const turfs = [
  {
    id: 1,
    name: "Green Valley Football Arena",
    location: "Andheri West, Mumbai",
    rating: 4.8,
    reviews: 234,
    price: 1200,
    image: "https://images.unsplash.com/photo-1772441257992-918b1adf0c0f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb290YmFsbCUyMHR1cmYlMjBmaWVsZHxlbnwxfHx8fDE3NzQ5MDMyNzR8MA&ixlib=rb-4.1.0&q=80&w=1080",
    sports: ["Football", "Cricket"],
    available: true,
  },
  {
    id: 2,
    name: "Elite Cricket Stadium",
    location: "Bandra East, Mumbai",
    rating: 4.9,
    reviews: 189,
    price: 1500,
    image: "https://images.unsplash.com/photo-1759733841123-b8e1d75ee45c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmlja2V0JTIwc3RhZGl1bSUyMHBpdGNofGVufDF8fHx8MTc3NTAxNzgzMHww&ixlib=rb-4.1.0&q=80&w=1080",
    sports: ["Cricket", "Football"],
    available: true,
  },
  {
    id: 3,
    name: "Pro Basketball Court",
    location: "Powai, Mumbai",
    rating: 4.7,
    reviews: 156,
    price: 800,
    image: "https://images.unsplash.com/photo-1710378844976-93a6538671ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXNrZXRiYWxsJTIwY291cnQlMjBpbmRvb3J8ZW58MXx8fHwxNzc1MDE3ODMwfDA&ixlib=rb-4.1.0&q=80&w=1080",
    sports: ["Basketball", "Volleyball"],
    available: false,
  },
  {
    id: 4,
    name: "Ace Badminton Arena",
    location: "Goregaon, Mumbai",
    rating: 4.6,
    reviews: 198,
    price: 600,
    image: "https://images.unsplash.com/photo-1626225015999-2e53f6aaa008?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWRtaW50b24lMjBjb3VydCUyMHNwb3J0c3xlbnwxfHx8fDE3NzUwMTc4MzF8MA&ixlib=rb-4.1.0&q=80&w=1080",
    sports: ["Badminton", "Tennis"],
    available: true,
  },
  {
    id: 5,
    name: "Royal Tennis Club",
    location: "Juhu, Mumbai",
    rating: 4.9,
    reviews: 267,
    price: 1000,
    image: "https://images.unsplash.com/photo-1766675122854-28fc70f50132?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZW5uaXMlMjBjb3VydCUyMG91dGRvb3J8ZW58MXx8fHwxNzc0OTgxODg5fDA&ixlib=rb-4.1.0&q=80&w=1080",
    sports: ["Tennis", "Badminton"],
    available: true,
  },
  {
    id: 6,
    name: "Champions Volleyball Arena",
    location: "Versova, Mumbai",
    rating: 4.5,
    reviews: 143,
    price: 700,
    image: "https://images.unsplash.com/photo-1771909712438-c90a7bbb6efb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2b2xsZXliYWxsJTIwY291cnQlMjBzcG9ydHN8ZW58MXx8fHwxNzc0OTc5NzE5fDA&ixlib=rb-4.1.0&q=80&w=1080",
    sports: ["Volleyball", "Basketball"],
    available: true,
  },
];

export function VenuesSection() {
  const [selectedTurf, setSelectedTurf] = useState(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const handleBook = (id) => {
    setSelectedTurf(id);
    setIsBookingOpen(true);
  };

  const selectedTurfData = turfs.find((t) => t.id === selectedTurf);

  const filteredTurfs = useMemo(() => {
    return turfs.filter((turf) => {
      const matchesCategory = activeCategory === "All" || turf.sports.includes(activeCategory);
      const matchesSearch = turf.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            turf.location.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <section id="venues" className="py-32 bg-transparent relative overflow-hidden min-h-screen">
      {/* Glassmorphic Background Elements */}
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute top-40 left-10 w-96 h-96 bg-[#39ff14] rounded-full blur-[150px]" />
        <div className="absolute bottom-40 right-10 w-96 h-96 bg-[#39ff14] rounded-full blur-[150px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <ScrollSection className="text-center mb-16">
          <span className="inline-block px-6 py-2 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 text-white/80 text-sm tracking-wider mb-6">
            DISCOVER & PLAY
          </span>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Featured
            <br />
            <span className="bg-gradient-to-r from-[#39ff14] to-[#2dd60f] bg-clip-text text-transparent">
              Sports Venues
            </span>
          </h2>
          <p className="text-xl text-white/50 max-w-2xl mx-auto font-light mb-10">
            Find the perfect turf, court, or field. Book instantly and start playing.
          </p>

          {/* Search and Filters Bar */}
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row gap-4 mb-8">
              <div className="relative flex-1 group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40 group-focus-within:text-[#39ff14] transition-colors" />
                <input
                  type="text"
                  placeholder="Search by venue name or location..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white placeholder:text-white/30 focus:outline-none focus:border-[#39ff14]/50 focus:bg-white/10 transition-all backdrop-blur-xl"
                />
              </div>
              <button className="flex items-center justify-center gap-2 px-8 py-4 bg-white/5 border border-white/10 rounded-2xl text-white hover:bg-white/10 hover:border-white/20 transition-all backdrop-blur-xl flex-shrink-0 group">
                <Filter className="w-5 h-5 text-white/60 group-hover:text-[#39ff14] transition-colors" />
                <span>Filters</span>
              </button>
            </div>

            {/* Categories */}
            <div className="flex overflow-x-auto pb-6 gap-3 snap-x [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`snap-start whitespace-nowrap px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                    activeCategory === category
                      ? "bg-[#39ff14] text-black shadow-[0_0_20px_rgba(57,255,20,0.3)]"
                      : "bg-white/5 text-white/70 hover:bg-white/10 border border-white/10 hover:border-white/20 hover:text-white"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </ScrollSection>

        {/* Turfs Grid with Staggered Animation */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 min-h-[500px]">
          <AnimatePresence mode="popLayout">
            {filteredTurfs.map((turf) => (
              <motion.div
                key={turf.id}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 30 }}
                transition={{ duration: 0.4, type: "spring", bounce: 0.3 }}
              >
                <TurfCard
                  {...turf}
                  index={0}
                  onBook={handleBook}
                />
              </motion.div>
            ))}
          </AnimatePresence>
          {filteredTurfs.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="col-span-full flex flex-col items-center justify-center text-center py-20"
            >
              <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-6 border border-white/10">
                <Search className="w-10 h-10 text-white/30" />
              </div>
              <h3 className="text-2xl font-semibold text-white mb-2">No venues found</h3>
              <p className="text-white/50 mb-6">Try adjusting your search or filters to find more turfs.</p>
              <button 
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("All");
                }}
                className="text-[#39ff14] hover:text-[#2dd60f] transition-colors underline underline-offset-4"
              >
                Clear all filters
              </button>
            </motion.div>
          )}
        </motion.div>

        {/* Explore Map View Button */}
        {filteredTurfs.length > 0 && (
          <ScrollSection delay={0.3} className="text-center mt-16 flex justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white/5 hover:bg-white/10 backdrop-blur-xl border border-white/20 text-white font-semibold rounded-full text-base transition-all duration-300 flex items-center gap-2 group"
            >
              <MapPin className="w-5 h-5 text-white/50 group-hover:text-[#39ff14] transition-colors" />
              Explore Map View
            </motion.button>
          </ScrollSection>
        )}
      </div>

      {/* Booking Dialog */}
      {selectedTurfData && (
        <BookingDialog
          isOpen={isBookingOpen}
          onClose={() => setIsBookingOpen(false)}
          turf={selectedTurfData}
        />
      )}
    </section>
  );
}
