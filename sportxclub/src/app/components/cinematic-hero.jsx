import { motion, useScroll, useTransform } from "motion/react";
import { ChevronDown, ArrowRight, Play } from "lucide-react";
import React, { useRef, useEffect, useState } from "react";
import { Link } from "react-router";

export function CinematicHero() {
  const containerRef = useRef(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Parallax effect
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "60%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6, 1], [1, 0.5, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);

  // Handle subtle mouse parallax for glowing orbs
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Memoize random particles to prevent re-rendering flicker on mouse move
  const particles = React.useMemo(() => {
    return [...Array(20)].map((_, i) => ({
      id: i,
      duration: Math.random() * 5 + 5,
      delay: Math.random() * 5,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      scale: Math.random() * 0.5 + 0.5,
    }));
  }, []);

  return (
    <section
      ref={containerRef}
      id="home"
      className="relative min-h-[100vh] flex items-center justify-center overflow-hidden bg-black"
    >
      {/* 
        Video-like Animated Background with Grain and Blobs
      */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 w-full h-[120vh] -top-[10vh] pointer-events-none"
      >
        {/* Dark base gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,_#1a103c_0%,_#000000_70%)] opacity-80" />

        {/* Ambient moving light blobs */}
        <motion.div 
          animate={{
            x: [0, 100, -50, 0],
            y: [0, -50, 100, 0],
            scale: [1, 1.2, 0.9, 1],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          style={{ x: mousePosition.x * -2, y: mousePosition.y * -2 }}
          className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-purple-600/20 blur-[120px]"
        />
        
        <motion.div 
          animate={{
            x: [0, -80, 60, 0],
            y: [0, 80, -60, 0],
            scale: [1, 1.3, 0.8, 1],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          style={{ x: mousePosition.x * 2, y: mousePosition.y * 2 }}
          className="absolute bottom-[-10%] right-[-10%] w-[45vw] h-[45vw] rounded-full bg-blue-600/20 blur-[120px]"
        />

        <motion.div 
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[20%] right-[30%] w-[30vw] h-[30vw] rounded-full bg-teal-500/10 blur-[100px]"
        />

        {/* Floating particles/elements for depth */}
        {particles.map((p) => (
          <motion.div
            key={p.id}
            animate={{
              y: ["0%", "-100%"],
              opacity: [0, 0.5, 0],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              ease: "linear",
              delay: p.delay,
            }}
            className="absolute w-1 h-1 bg-white rounded-full blur-[1px]"
            style={{
              left: p.left,
              top: p.top,
              scale: p.scale,
            }}
          />
        ))}

        {/* Noise/Grain Texture Overlay */}
        <div 
          className="absolute inset-0 opacity-20 mix-blend-overlay pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          }}
        />
      </motion.div>

      {/* Content Container */}
      <motion.div
        style={{ y: contentY, opacity, scale }}
        className="relative z-10 flex flex-col items-center justify-center text-center px-4 w-full max-w-5xl mx-auto mt-20"
      >
        {/* Subtitle / Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="mb-8 px-5 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl shadow-[0_4px_24px_-4px_rgba(0,0,0,0.5)] flex items-center gap-3 cursor-pointer group"
        >
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
          </span>
          <span className="text-sm font-medium tracking-wide text-white/80 group-hover:text-white transition-colors">
            Introducing SportX Premium
          </span>
          <ArrowRight className="w-4 h-4 text-white/50 group-hover:text-white transition-colors group-hover:translate-x-1 duration-300" />
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="text-6xl md:text-8xl lg:text-9xl font-bold text-white tracking-tight leading-[1] mb-8"
        >
          Book spaces. <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-indigo-400 to-blue-400">
            Create magic.
          </span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
          className="max-w-2xl text-lg md:text-xl text-white/60 font-normal mb-12 leading-relaxed"
        >
          Experience premium turf booking with cinematic flair. Find your arena, gather your team, and dominate the field seamlessly.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-5 items-center"
        >
          <Link to="/venues" className="group relative px-8 py-4 bg-white text-black font-semibold text-base rounded-full overflow-hidden hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] transition-all duration-500">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-100 to-blue-100 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <span className="relative z-10 flex items-center gap-2">
              Start Booking
            </span>
          </Link>
          
          <button className="group px-8 py-4 bg-transparent text-white font-medium text-base rounded-full flex items-center gap-3 hover:bg-white/5 transition-colors duration-300 border border-transparent hover:border-white/10">
            <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center group-hover:bg-white/20 transition-colors">
              <Play className="w-4 h-4 text-white ml-1" />
            </div>
            Watch Showreel
          </button>
        </motion.div>
      </motion.div>

      {/* Modern Gradient Floor Reflection */}
      <div className="absolute bottom-0 left-0 w-full h-[30vh] bg-gradient-to-t from-black via-black/80 to-transparent pointer-events-none" />
      <div className="absolute bottom-[-10vh] left-1/2 -translate-x-1/2 w-[80vw] h-[20vh] bg-purple-500/20 blur-[100px] pointer-events-none" />

      {/* Minimalist Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        style={{ opacity: useTransform(scrollYProgress, [0, 0.1], [1, 0]) }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
          className="w-[1px] h-12 bg-gradient-to-b from-white/0 via-white/50 to-white/0"
        />
        <span className="text-[10px] font-medium tracking-[0.3em] text-white/40 uppercase">
          Scroll
        </span>
      </motion.div>
    </section>
  );
}
