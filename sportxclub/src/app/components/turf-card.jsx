import { motion } from "motion/react";
import { MapPin, Star, Clock, IndianRupee, Calendar } from "lucide-react";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function TurfCard({
  id,
  name,
  location,
  rating,
  reviews,
  price,
  image,
  sports,
  available,
  index,
  onBook,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -15, scale: 1.02 }}
      className="group relative"
    >
      {/* Glow Effect on Hover */}
      <div className="absolute -inset-1 bg-gradient-to-r from-[#39ff14]/30 to-[#2dd60f]/30 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden group-hover:border-[#39ff14]/50 transition-all duration-500 shadow-xl">
        {/* Image Container */}
        <div className="relative h-56 overflow-hidden" data-cursor="view">
          <motion.img
            src={image}
            alt={name}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.6 }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="absolute top-4 left-4"
          >
            <span
              className={`px-4 py-2 rounded-full text-xs font-semibold backdrop-blur-xl ${
                available
                  ? "bg-[#39ff14]/20 text-[#39ff14] border border-[#39ff14]/30"
                  : "bg-red-500/20 text-red-400 border border-red-500/30"
              }`}
            >
              {available ? "Available" : "Booked"}
            </span>
          </motion.div>

          {/* Price Badge */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="absolute top-4 right-4"
          >
            <div className="bg-black/60 backdrop-blur-xl px-4 py-2 rounded-full border border-white/20">
              <span className="text-[#39ff14] font-bold text-lg">₹{price}</span>
              <span className="text-white/60 text-xs ml-1">/hr</span>
            </div>
          </motion.div>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Title */}
          <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#39ff14] transition-colors">
            {name}
          </h3>

          {/* Location */}
          <div className="flex items-center gap-2 text-white/60 mb-4">
            <MapPin className="w-4 h-4 text-[#39ff14]" />
            <span className="text-sm font-light">{location}</span>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-3 mb-4">
            <div className="flex items-center gap-1">
              <Star className="w-5 h-5 fill-[#39ff14] text-[#39ff14]" />
              <span className="text-white font-semibold">{rating}</span>
            </div>
            <span className="text-white/50 text-sm font-light">({reviews} reviews)</span>
          </div>

          {/* Sports Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {sports.map((sport, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-white/70 font-light hover:border-[#39ff14]/50 hover:text-[#39ff14] transition-all"
              >
                {sport}
              </motion.span>
            ))}
          </div>

          {/* Book Button */}
          <motion.button
            onClick={() => onBook(id)}
            disabled={!available}
            whileHover={available ? { scale: 1.02, boxShadow: "0 0 30px rgba(57, 255, 20, 0.4)" } : {}}
            whileTap={available ? { scale: 0.98 } : {}}
            className={`w-full py-4 rounded-xl font-semibold text-base transition-all duration-300 ${
              available
                ? "bg-gradient-to-r from-[#39ff14] to-[#2dd60f] text-black hover:from-[#2dd60f] hover:to-[#39ff14] shadow-lg shadow-[#39ff14]/30"
                : "bg-white/5 text-white/40 cursor-not-allowed border border-white/10"
            }`}
          >
            {available ? (
              <span className="flex items-center justify-center gap-2">
                Book Now
                <Calendar className="w-5 h-5" />
              </span>
            ) : (
              "Not Available"
            )}
          </motion.button>
        </div>

        {/* Corner Accents */}
        <div className="absolute top-0 right-0 w-20 h-20 border-t-2 border-r-2 border-[#39ff14] opacity-0 group-hover:opacity-30 transition-opacity duration-500 rounded-tr-3xl" />
        <div className="absolute bottom-0 left-0 w-20 h-20 border-b-2 border-l-2 border-[#39ff14] opacity-0 group-hover:opacity-30 transition-opacity duration-500 rounded-bl-3xl" />
      </div>
    </motion.div>
  );
}
