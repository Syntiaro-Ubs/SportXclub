import { motion } from "motion/react";
import { Award, Target, TrendingUp, Users } from "lucide-react";
import { ScrollSection } from "./scroll-section";

const stats = [
  { icon: Users, value: "25K+", label: "Active Users" },
  { icon: Award, value: "100+", label: "Premium Venues" },
  { icon: TrendingUp, value: "50K+", label: "Bookings Made" },
  { icon: Target, value: "4.8", label: "Average Rating" },
];

export function AboutSection() {
  return (
    <section id="about" className="py-32 bg-transparent relative overflow-hidden">
      {/* Animated Grid Background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(#39ff14 1px, transparent 1px), linear-gradient(90deg, #39ff14 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <ScrollSection>
            <span className="inline-block px-6 py-2 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 text-white/80 text-sm tracking-wider mb-6">
              ABOUT US
            </span>

            <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 leading-tight">
              Play Your Game,
              <br />
              <span className="bg-gradient-to-r from-[#39ff14] to-[#2dd60f] bg-clip-text text-transparent">
                We Handle Rest
              </span>
            </h2>

            <p className="text-xl text-white/60 mb-6 leading-relaxed font-light">
              SportXClub is your go-to platform for booking premium sports venues across the city. 
              We connect sports enthusiasts with top-quality facilities, making it easier than ever 
              to pursue your passion.
            </p>

            <p className="text-xl text-white/60 mb-10 leading-relaxed font-light">
              Whether you're a casual player or a serious athlete, we've got the perfect venue for you. 
              From cricket grounds to badminton courts, tennis arenas to football turfs.
            </p>

            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(57, 255, 20, 0.5)" }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-5 bg-gradient-to-r from-[#39ff14] to-[#2dd60f] text-black font-semibold rounded-full text-lg transition-all duration-300"
            >
              Explore Venues
            </motion.button>
          </ScrollSection>

          {/* Right Stats */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <ScrollSection key={index} delay={index * 0.1}>
                <motion.div
                  whileHover={{ scale: 1.05, y: -5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 text-center group hover:border-[#39ff14]/50 transition-all shadow-lg hover:shadow-[#39ff14]/20"
                >
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    className="w-16 h-16 bg-gradient-to-br from-[#39ff14]/20 to-[#2dd60f]/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:from-[#39ff14]/30 group-hover:to-[#2dd60f]/20 transition-all"
                  >
                    <stat.icon className="w-8 h-8 text-[#39ff14]" />
                  </motion.div>
                  <div className="text-4xl md:text-5xl font-bold text-white mb-2 group-hover:text-[#39ff14] transition-colors">
                    {stat.value}
                  </div>
                  <div className="text-white/50 uppercase text-sm tracking-wider font-light">
                    {stat.label}
                  </div>
                </motion.div>
              </ScrollSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}