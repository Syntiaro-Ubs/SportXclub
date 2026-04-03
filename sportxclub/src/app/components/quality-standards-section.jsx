import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";
import { ScrollSection } from "./scroll-section";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const standards = [
  "FIFA-certified synthetic grass",
  "Professional-grade LED floodlights",
  "Anti-shock shockpad flooring",
  "Premium changing rooms & showers",
  "On-site physiotherapy & first aid",
  "Spectator seating with dugout"
];

export function QualityStandardsSection() {
  return (
    <section className="py-32 bg-transparent relative overflow-hidden border-y border-white/5">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-black/90 to-black z-0" />
      
      {/* Dynamic Background Noise/Texture could go here, simulating a dark cinematic feel */}
      <div className="absolute inset-0 opacity-10 mix-blend-overlay pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <ScrollSection>
            <div className="max-w-xl">
              <span className="inline-block px-6 py-2 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 text-white/80 text-sm tracking-wider mb-6">
                OUR PROMISE
              </span>
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
                Uncompromising <br />
                <span className="text-[#39ff14]">Standards</span>
              </h2>
              <p className="text-xl text-white/60 mb-10 font-light">
                Every venue on sportXclub undergoes a rigorous 50-point inspection before being listed. We don't just book turfs; we guarantee a premium playing experience.
              </p>
              
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                {standards.map((standard, i) => (
                  <motion.li 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    className="flex items-center gap-3 text-white/80"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#39ff14] flex-shrink-0" />
                    <span className="font-light">{standard}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </ScrollSection>

          <ScrollSection delay={0.2} className="relative h-[600px] w-full rounded-3xl overflow-hidden border border-white/10 group">
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10" />
            
            <ImageWithFallback 
              src="https://images.unsplash.com/photo-1632380148925-ff9f845087f8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBzcG9ydHMlMjB0dXJmJTIwbmlnaHR0aW1lJTIwbGVkJTIwbGlnaHRzfGVufDF8fHx8MTc3NTEwMjMyN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
              alt="Premium Sports Turf" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            
            <div className="absolute bottom-8 left-8 right-8 z-20">
              <div className="backdrop-blur-md bg-black/40 border border-white/20 p-6 rounded-2xl">
                <div className="text-white font-semibold text-lg mb-1">Elite Infrastructure</div>
                <div className="text-white/60 text-sm font-light">Designed for professional-level gameplay</div>
              </div>
            </div>
          </ScrollSection>
          
        </div>
      </div>
    </section>
  );
}