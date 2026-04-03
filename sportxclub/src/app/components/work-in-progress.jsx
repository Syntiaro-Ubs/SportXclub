import { motion } from "motion/react";
import { Wrench, Sparkles, ArrowRight } from "lucide-react";
import { Link } from "react-router";

export function WorkInProgress({ 
  title, 
  subtitle = "We are crafting something extraordinary. Check back soon." 
}) {
  return (
    <div className="relative min-h-[80vh] flex flex-col items-center justify-center px-4 overflow-hidden pt-20">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex flex-col items-center text-center max-w-2xl mx-auto"
      >
        <div className="mb-8 relative">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 border-2 border-dashed border-[#39ff14]/30 rounded-full"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
            className="absolute inset-[-10px] border border-[#39ff14]/10 rounded-full"
          />
          <div className="w-24 h-24 bg-black/50 backdrop-blur-xl border border-[#39ff14]/20 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(57,255,20,0.15)] relative">
            <Wrench className="w-10 h-10 text-[#39ff14]" />
            <motion.div
              animate={{ opacity: [0, 1, 0], scale: [0.8, 1.2, 0.8] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute -top-1 -right-1"
            >
              <Sparkles className="w-5 h-5 text-white" />
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-6"
        >
          <span className="w-2 h-2 rounded-full bg-[#39ff14] animate-pulse" />
          <span className="text-xs font-medium tracking-[0.2em] text-white/70 uppercase">Work in Progress</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-5xl md:text-7xl font-bold text-white tracking-tight mb-6"
        >
          {title}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-lg md:text-xl text-white/60 font-normal mb-10 max-w-xl"
        >
          {subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <Link 
            to="/"
            className="group relative px-8 py-4 bg-transparent text-white font-medium text-base rounded-full flex items-center gap-3 hover:bg-white/5 transition-colors duration-300 border border-white/20 hover:border-[#39ff14]/50"
          >
            Back to Home
            <ArrowRight className="w-4 h-4 text-white/50 group-hover:text-[#39ff14] transition-colors group-hover:translate-x-1 duration-300" />
          </Link>
        </motion.div>
      </motion.div>

      {/* Decorative background blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-[#39ff14]/5 rounded-full blur-[120px] pointer-events-none" />
    </div>
  );
}
