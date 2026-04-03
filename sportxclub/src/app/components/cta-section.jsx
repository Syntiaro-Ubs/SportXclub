import { motion } from "motion/react";
import { ArrowRight, Play } from "lucide-react";
import { ScrollSection } from "./scroll-section";
import { Link } from "react-router";

export function CTASection() {
  return (
    <section className="py-32 bg-transparent relative overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#39ff14]/5 via-transparent to-[#39ff14]/5" />
        <motion.div
          className="absolute top-0 left-0 w-full h-full opacity-30"
          style={{
            backgroundImage: `radial-gradient(circle at 20% 50%, rgba(57, 255, 20, 0.15) 0%, transparent 50%),
                             radial-gradient(circle at 80% 50%, rgba(57, 255, 20, 0.15) 0%, transparent 50%)`,
          }}
          animate={{
            backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <ScrollSection>
          <div className="max-w-5xl mx-auto text-center">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: false }}
              transition={{ duration: 0.6 }}
              className="inline-block mb-8"
            >
              <span className="px-6 py-2 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 text-white/80 text-sm tracking-wider">
                🚀 GET STARTED TODAY
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-8 leading-tight"
            >
              Ready To Play
              <br />
              <span className="bg-gradient-to-r from-[#39ff14] to-[#2dd60f] bg-clip-text text-transparent">
                Your Best Game?
              </span>
            </motion.h2>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl md:text-2xl text-white/60 mb-12 max-w-3xl mx-auto font-light leading-relaxed"
            >
              Join thousands of athletes who trust SportXClub for their sports venue bookings.
              Premium facilities at your fingertips.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-6"
            >
              <Link to="/venues">
                <motion.button
                  whileHover={{ 
                    scale: 1.05, 
                    boxShadow: "0 0 60px rgba(57, 255, 20, 0.6)",
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="group px-12 py-6 bg-gradient-to-r from-[#39ff14] to-[#2dd60f] text-black font-bold rounded-full text-lg transition-all duration-300 flex items-center gap-3 shadow-xl shadow-[#39ff14]/30"
                >
                  Book Your Venue Now
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </Link>

              <motion.button
                whileHover={{ 
                  scale: 1.05, 
                }}
                whileTap={{ scale: 0.95 }}
                className="group px-12 py-6 bg-white/5 hover:bg-white/10 backdrop-blur-xl border-2 border-white/20 text-white font-bold rounded-full text-lg transition-all duration-300 flex items-center gap-3 hover:border-[#39ff14]/50"
              >
                <Play className="w-5 h-5 group-hover:scale-110 transition-transform" />
                Watch Demo
              </motion.button>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: false }}
              transition={{ duration: 1, delay: 0.8 }}
              className="mt-16 flex flex-wrap items-center justify-center gap-8 text-white/40 text-sm"
            >
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-[#39ff14]" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                  <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
                </svg>
                <span>No Booking Fees</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-[#39ff14]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Instant Confirmation</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-[#39ff14]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                </svg>
                <span>Secure Payments</span>
              </div>
            </motion.div>
          </div>
        </ScrollSection>
      </div>
    </section>
  );
}
