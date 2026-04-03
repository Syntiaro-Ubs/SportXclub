import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ScrollSection } from "./scroll-section";
import { ParallaxSection } from "./parallax-section";
import pickleballImg from "../../assets/pickleball.jpeg";

const sports = [
  {
    name: "Football",
    image: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800&h=600&fit=crop",
    venues: "35+ Venues",
    color: "from-green-500/20 to-emerald-500/20",
  },
  {
    name: "Cricket",
    image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=800&h=600&fit=crop",
    venues: "28+ Venues",
    color: "from-blue-500/20 to-cyan-500/20",
  },
  {
    name: "Basketball",
    image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800&h=600&fit=crop",
    venues: "18+ Venues",
    color: "from-orange-500/20 to-red-500/20",
  },
  {
    name: "Badminton",
    image: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=800&h=600&fit=crop",
    venues: "42+ Venues",
    color: "from-yellow-500/20 to-amber-500/20",
  },
  {
    name: "Tennis",
    image: "https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?w=800&h=600&fit=crop",
    venues: "24+ Venues",
    color: "from-purple-500/20 to-pink-500/20",
  },
  {
    name: "Pickleball",
    image: pickleballImg,
    venues: "12+ Venues",
    color: "from-lime-500/20 to-green-500/20",
  },
];

export function SportsShowcase() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.8, 1, 1, 0.8]);

  return (
    <section ref={containerRef} className="py-32 bg-transparent relative overflow-hidden">
      {/* Parallax Background */}
      <ParallaxSection speed={-0.3} className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#39ff14]/10 via-transparent to-[#39ff14]/10" />
      </ParallaxSection>

      <motion.div style={{ opacity, scale }} className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <ScrollSection className="text-center mb-20">
          <span className="inline-block px-6 py-2 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 text-white/80 text-sm tracking-wider mb-6">
            SPORTS WE OFFER
          </span>
          <h2 className="text-5xl md:text-7xl font-bold text-white mb-6">
            Every Sport,
            <br />
            <span className="bg-gradient-to-r from-[#39ff14] to-[#2dd60f] bg-clip-text text-transparent">
              Every Venue
            </span>
          </h2>
          <p className="text-xl text-white/50 max-w-2xl mx-auto font-light">
            From cricket pitches to badminton courts, we've got you covered
          </p>
        </ScrollSection>

        {/* Sports Marquee */}
        <div className="relative w-[100vw] left-1/2 -translate-x-1/2 overflow-hidden flex py-10">
          {/* Fading Edges */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-black to-transparent z-20 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-black to-transparent z-20 pointer-events-none" />
          
          <div className="flex gap-6 w-max animate-marquee hover:pause-animation px-6">
            {[...sports, ...sports].map((sport, index) => (
              <div key={index} className="w-[280px] md:w-[360px] shrink-0">
                <motion.div
                  whileHover={{ scale: 1.05, y: -10 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="group relative overflow-hidden rounded-3xl aspect-[3/4] cursor-pointer"
                >
                  {/* Image */}
                  <div className="absolute inset-0" data-cursor="view">
                    <motion.img
                      src={sport.image}
                      alt={sport.name}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                    <div className={`absolute inset-0 bg-gradient-to-t ${sport.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                  </div>

                  {/* Content */}
                  <div className="absolute inset-0 p-8 flex flex-col justify-end">
                    <motion.div
                      initial={{ y: 20, opacity: 0 }}
                      whileInView={{ y: 0, opacity: 1 }}
                      viewport={{ once: false }}
                      transition={{ delay: 0.2 }}
                    >
                      <div className="text-sm text-[#39ff14] mb-2 font-semibold tracking-wider">
                        {sport.venues}
                      </div>
                      <h3 className="text-3xl md:text-4xl font-bold text-white mb-4 group-hover:text-[#39ff14] transition-colors">
                        {sport.name}
                      </h3>
                      
                      {/* Hover Button */}
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileHover={{ opacity: 1, y: 0 }}
                        className="opacity-0 group-hover:opacity-100 transition-all duration-300"
                      >
                        <button className="px-6 py-3 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full text-white text-sm hover:bg-[#39ff14] hover:text-black hover:border-[#39ff14] transition-all duration-300">
                          Explore Venues
                        </button>
                      </motion.div>
                    </motion.div>
                  </div>

                  {/* Corner Accent */}
                  <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-[#39ff14] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-4 left-4 w-12 h-12 border-b-2 border-l-2 border-[#39ff14] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
