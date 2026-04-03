import { motion } from "motion/react";
import { Sparkles, Crown, Zap, Gift } from "lucide-react";
import { ScrollSection } from "./scroll-section";

const benefits = [
  {
    icon: Crown,
    title: "Founding Member Status",
    description: "Get an exclusive badge on your profile showing you were here from day one."
  },
  {
    icon: Zap,
    title: "Priority Bookings",
    description: "Access premium slots 24 hours before they open to regular members."
  },
  {
    icon: Gift,
    title: "Zero Booking Fees",
    description: "Enjoy zero platform convenience fees for your first 5 bookings."
  }
];

export function LaunchPromoSection() {
  return (
    <section className="py-32 bg-transparent relative overflow-hidden">
      {/* Background Orbs */}
      <motion.div
        className="absolute top-1/2 left-1/4 w-96 h-96 bg-[#39ff14] rounded-full opacity-10 blur-[150px]"
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 50, 0],
          y: [0, -50, 0],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-1/2 right-1/4 w-96 h-96 bg-[#a855f7] rounded-full opacity-10 blur-[150px]"
        animate={{
          scale: [1, 1.3, 1],
          x: [0, -50, 0],
          y: [0, 50, 0],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container mx-auto px-6 relative z-10">
        <ScrollSection className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 text-white/80 text-sm tracking-wider mb-6">
            <Sparkles className="w-4 h-4 text-[#39ff14]" />
            LIMITED TIME LAUNCH OFFER
          </span>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Be Among The <span className="text-[#39ff14]">First</span>
          </h2>
          <p className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto font-light">
            We're just getting started. Join today to unlock exclusive perks reserved only for our earliest adopters. 
          </p>
        </ScrollSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {benefits.map((benefit, index) => (
            <ScrollSection key={index} delay={index * 0.1}>
              <motion.div
                whileHover={{ scale: 1.05, y: -10 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="relative group h-full"
              >
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#39ff14]/20 to-transparent rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Card */}
                <div className="h-full relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 flex flex-col group-hover:border-[#39ff14]/30 transition-all duration-500">
                  {/* Icon */}
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    className="w-16 h-16 bg-gradient-to-br from-[#39ff14]/20 to-transparent rounded-2xl flex items-center justify-center mb-8 border border-[#39ff14]/10"
                  >
                    <benefit.icon className="w-8 h-8 text-[#39ff14]" />
                  </motion.div>

                  <h3 className="text-2xl font-bold text-white mb-4">{benefit.title}</h3>
                  <p className="text-white/60 leading-relaxed font-light flex-grow">
                    {benefit.description}
                  </p>
                </div>
              </motion.div>
            </ScrollSection>
          ))}
        </div>
      </div>
    </section>
  );
}