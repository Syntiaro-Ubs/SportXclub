import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { ScrollSection } from "../components/scroll-section";

export function Contact() {
  const [stars, setStars] = useState([]);

  useEffect(() => {
    // Generate stars for the background
    const newStars = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      size: Math.random() * 3 + 1,
      opacity: Math.random() * 0.5 + 0.2
    }));
    setStars(newStars);
  }, []);

  return (
    <main className="w-full pt-32 pb-24 min-h-screen relative overflow-hidden bg-black">
      {/* Background Stars & Blurs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {stars.map((star) => (
          <motion.div
            key={star.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: star.opacity }}
            transition={{ duration: 2, delay: Math.random() * 2 }}
            className="absolute rounded-full bg-[#a855f7]"
            style={{
              top: star.top,
              left: star.left,
              width: `${star.size}px`,
              height: `${star.size}px`,
              boxShadow: `0 0 ${star.size * 2}px #a855f7`
            }}
          />
        ))}
        {/* Subtle glowing orbs */}
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-[#a855f7]/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-[#39ff14]/5 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10 min-h-[70vh] flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          {/* Left Column - Heading */}
          <ScrollSection>
            <div className="max-w-xl">
              <h1 className="text-5xl md:text-7xl font-bold text-white leading-[1.1] mb-8">
                "Together We<br />
                Create Something<br />
                <span className="text-[#39ff14]">Unique</span>"
              </h1>
              <div className="flex items-center gap-3 text-white/70 text-lg md:text-xl font-light">
                <div className="w-2 h-2 rounded-full bg-white/50" />
                <p>Connect with us anytime</p>
              </div>
            </div>
          </ScrollSection>

          {/* Right Column - Form */}
          <ScrollSection delay={0.2}>
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-12">Let's Get Started</h2>
              
              <form className="space-y-10" onSubmit={(e) => {
                e.preventDefault();
                alert('Coming Soon! This feature will be available shortly.');
              }}>
                
                {/* Name & Company */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div className="flex flex-col gap-2 group">
                    <label className="text-white text-sm font-semibold tracking-wide">Name</label>
                    <input 
                      type="text" 
                      className="w-full bg-transparent border-b border-white/20 focus:border-[#39ff14] outline-none text-white py-2 transition-colors placeholder:text-white/20"
                    />
                  </div>
                  <div className="flex flex-col gap-2 group">
                    <label className="text-white text-sm font-semibold tracking-wide">Company Name</label>
                    <input 
                      type="text" 
                      className="w-full bg-transparent border-b border-white/20 focus:border-[#39ff14] outline-none text-white py-2 transition-colors placeholder:text-white/20"
                    />
                  </div>
                </div>

                {/* Email & Contact Number */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div className="flex flex-col gap-2 group">
                    <label className="text-white text-sm font-semibold tracking-wide">Email Address</label>
                    <input 
                      type="email" 
                      className="w-full bg-transparent border-b border-white/20 focus:border-[#39ff14] outline-none text-white py-2 transition-colors placeholder:text-white/20"
                    />
                  </div>
                  <div className="flex flex-col gap-2 group">
                    <label className="text-white text-sm font-semibold tracking-wide">Contact Number</label>
                    <input 
                      type="tel" 
                      className="w-full bg-transparent border-b border-white/20 focus:border-[#39ff14] outline-none text-white py-2 transition-colors placeholder:text-white/20"
                    />
                  </div>
                </div>

                {/* Subject */}
                <div className="flex flex-col gap-2 group">
                  <label className="text-white text-sm font-semibold tracking-wide">Subject</label>
                  <input 
                    type="text" 
                    className="w-full bg-transparent border-b border-white/20 focus:border-[#39ff14] outline-none text-white py-2 transition-colors placeholder:text-white/20"
                  />
                </div>

                {/* Message */}
                <div className="flex flex-col gap-2 group">
                  <label className="text-white text-sm font-semibold tracking-wide">Message</label>
                  <textarea 
                    rows={1}
                    className="w-full bg-transparent border-b border-white/20 focus:border-[#39ff14] outline-none text-white py-2 transition-colors placeholder:text-white/20 resize-none min-h-[40px] overflow-hidden"
                  />
                </div>

                {/* Submit Button */}
                <div className="pt-6">
                  <motion.button 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="px-10 py-4 bg-[#39ff14] text-black font-semibold rounded-full hover:shadow-[0_0_30px_rgba(57,255,20,0.4)] transition-all duration-300 flex items-center gap-2"
                  >
                    Submit Form
                  </motion.button>
                </div>

              </form>
            </div>
          </ScrollSection>

        </div>
      </div>
    </main>
  );
}
