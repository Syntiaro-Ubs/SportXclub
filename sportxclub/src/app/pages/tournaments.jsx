import { motion } from "motion/react";
import { Search, MapPin, CalendarCheck, Trophy, CreditCard, ChevronRight } from "lucide-react";
import { ScrollSection } from "../components/scroll-section";

const steps = [
  {
    icon: Search,
    title: "Find Your Turf",
    description: "Browse through our curated list of premium sports venues. Use our smart filters to find the perfect turf, court, or field that matches your requirements.",
    color: "from-blue-500/20 to-blue-500/5",
    iconColor: "text-blue-400"
  },
  {
    icon: MapPin,
    title: "Check Availability",
    description: "View real-time availability for your preferred date and time. Our dynamic scheduling system ensures you never double-book a venue.",
    color: "from-purple-500/20 to-purple-500/5",
    iconColor: "text-purple-400"
  },
  {
    icon: CreditCard,
    title: "Secure Booking",
    description: "Book instantly with our secure payment gateway. Choose between hourly, monthly, or yearly packages depending on your needs.",
    color: "from-[#39ff14]/20 to-[#39ff14]/5",
    iconColor: "text-[#39ff14]"
  },
  {
    icon: Trophy,
    title: "Play & Enjoy",
    description: "Show up at the venue, present your digital booking confirmation, and start playing. It's that simple.",
    color: "from-orange-500/20 to-orange-500/5",
    iconColor: "text-orange-400"
  }
];

export function Tournaments() {
  return (
    <main className="w-full pt-32 pb-24 min-h-screen relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#39ff14]/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <ScrollSection className="text-center max-w-3xl mx-auto mb-20">
          <span className="inline-block px-6 py-2 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 text-white/80 text-sm tracking-wider mb-6">
            SIMPLE & FAST
          </span>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            How <span className="text-[#39ff14]">sportXclub</span> Works
          </h1>
          <p className="text-xl text-white/60 font-light">
            We've streamlined the booking process so you can focus on what matters most—playing the game. Here's how to get started.
          </p>
        </ScrollSection>

        <div className="max-w-5xl mx-auto">
          {steps.map((step, index) => (
            <ScrollSection 
              key={index} 
              delay={index * 0.1}
              className="relative mb-12 last:mb-0 group"
            >
              {/* Connection Line (except for last item) */}
              {index !== steps.length - 1 && (
                <div className="absolute left-12 top-24 bottom-[-3rem] w-0.5 bg-gradient-to-b from-white/20 to-transparent hidden md:block" />
              )}

              <div className="flex flex-col md:flex-row gap-8 items-start md:items-center p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md hover:bg-white/10 transition-all duration-500 group-hover:border-white/20">
                
                {/* Step Number & Icon */}
                <div className="flex-shrink-0 flex items-center justify-center relative">
                  <div className={`w-24 h-24 rounded-2xl bg-gradient-to-br ${step.color} border border-white/10 flex items-center justify-center relative z-10 backdrop-blur-xl transform group-hover:scale-105 transition-transform duration-500`}>
                    <step.icon className={`w-10 h-10 ${step.iconColor}`} />
                  </div>
                  <div className="absolute -top-4 -right-4 w-10 h-10 rounded-full bg-black border border-white/10 flex items-center justify-center text-white/50 font-bold text-xl z-20">
                    {index + 1}
                  </div>
                </div>

                {/* Content */}
                <div className="flex-grow">
                  <h3 className="text-2xl font-bold text-white mb-3 flex items-center gap-3">
                    {step.title}
                  </h3>
                  <p className="text-white/60 text-lg leading-relaxed font-light">
                    {step.description}
                  </p>
                </div>

                {/* Action arrow (decorative) */}
                <div className="hidden md:flex flex-shrink-0 w-12 h-12 rounded-full border border-white/10 items-center justify-center text-white/30 group-hover:text-[#39ff14] group-hover:border-[#39ff14]/30 transition-all duration-300">
                  <ChevronRight className="w-5 h-5" />
                </div>
              </div>
            </ScrollSection>
          ))}
        </div>

        {/* CTA */}
        <ScrollSection delay={0.5} className="mt-24 text-center">
          <div className="p-12 rounded-3xl bg-gradient-to-br from-[#39ff14]/10 to-transparent border border-[#39ff14]/20 backdrop-blur-xl max-w-4xl mx-auto relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#39ff14]/20 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2" />
            
            <h3 className="text-3xl font-bold text-white mb-4 relative z-10">Ready to Hit the Turf?</h3>
            <p className="text-white/60 text-lg mb-8 max-w-2xl mx-auto relative z-10">
              Join thousands of sports enthusiasts who have already made sportXclub their go-to booking platform.
            </p>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative z-10 px-8 py-4 bg-[#39ff14] text-black font-semibold rounded-full text-lg hover:shadow-[0_0_30px_rgba(57,255,20,0.4)] transition-all flex items-center gap-2 mx-auto"
            >
              <CalendarCheck className="w-5 h-5" />
              Book Your First Turf
            </motion.button>
          </div>
        </ScrollSection>
      </div>
    </main>
  );
}