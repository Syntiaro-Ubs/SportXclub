import { motion } from "motion/react";
import { Zap, Shield, Clock, Headphones, CreditCard, MapPin } from "lucide-react";
import { ScrollSection } from "./scroll-section";

const features = [
  {
    icon: Zap,
    title: "Instant Booking",
    description: "Book your favorite venue in seconds with our streamlined booking process.",
  },
  {
    icon: Shield,
    title: "Verified Venues",
    description: "All venues are thoroughly verified and maintained to ensure quality.",
  },
  {
    icon: Clock,
    title: "24/7 Availability",
    description: "Access our platform anytime, anywhere. Book slots that fit your schedule.",
  },
  {
    icon: Headphones,
    title: "Customer Support",
    description: "Round-the-clock support to help you with any queries or concerns.",
  },
  {
    icon: CreditCard,
    title: "Secure Payments",
    description: "Multiple payment options with bank-level security for your transactions.",
  },
  {
    icon: MapPin,
    title: "Wide Coverage",
    description: "100+ venues across the city. Find the perfect spot near you.",
  },
];

export function FeaturesSection() {
  return (
    <section className="py-32 bg-transparent relative overflow-hidden">
      {/* Glassmorphic Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] bg-[#39ff14] rounded-full blur-[200px]" />
        <div className="absolute bottom-1/3 right-1/4 w-[600px] h-[600px] bg-[#39ff14] rounded-full blur-[200px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <ScrollSection className="text-center mb-20">
          <span className="inline-block px-6 py-2 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 text-white/80 text-sm tracking-wider mb-6">
            WHY CHOOSE US
          </span>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Built For
            <br />
            <span className="bg-gradient-to-r from-[#39ff14] to-[#2dd60f] bg-clip-text text-transparent">
              Excellence
            </span>
          </h2>
          <p className="text-xl text-white/50 max-w-2xl mx-auto font-light">
            Premium features designed to elevate your sports experience
          </p>
        </ScrollSection>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <ScrollSection key={index} delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -10, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="group h-full"
              >
                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 hover:border-[#39ff14]/50 transition-all duration-500 shadow-lg hover:shadow-[#39ff14]/20 h-full">
                  {/* Icon */}
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    className="w-16 h-16 bg-gradient-to-br from-[#39ff14]/20 to-[#2dd60f]/10 rounded-2xl flex items-center justify-center mb-6 group-hover:from-[#39ff14]/30 group-hover:to-[#2dd60f]/20 transition-all"
                  >
                    <feature.icon className="w-8 h-8 text-[#39ff14]" />
                  </motion.div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-[#39ff14] transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-white/60 leading-relaxed font-light">
                    {feature.description}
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