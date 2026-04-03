import { motion, AnimatePresence } from "motion/react";
import { X, Mail, Lock, User, ArrowRight } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

export function AuthDialog({ isOpen, onClose }) {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md z-[101] p-4"
          >
            <div className="relative bg-[#111] border border-[#39ff14]/30 rounded-3xl p-8 shadow-[0_0_50px_rgba(57,255,20,0.15)] overflow-hidden">
              {/* Background Effects */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#39ff14]/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#39ff14]/10 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2" />

              <button
                onClick={onClose}
                className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative z-10">
                <div className="text-center mb-8">
                  <div className="w-20 h-20 bg-[#39ff14]/20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Lock className="w-10 h-10 text-[#39ff14]" />
                  </div>
                  <h2 className="text-3xl font-bold text-white mb-3">
                    Coming Soon
                  </h2>
                  <p className="text-white/60 text-base leading-relaxed">
                    We're working hard to bring you an amazing authentication experience. 
                    Sign in and registration features will be available soon!
                  </p>
                </div>

                <div className="mt-8 text-center">
                  <Button 
                    onClick={onClose}
                    className="px-8 py-3 bg-gradient-to-r from-[#39ff14] to-[#2dd60f] hover:from-[#2dd60f] hover:to-[#39ff14] text-black font-bold rounded-xl shadow-lg shadow-[#39ff14]/20 transition-all"
                  >
                    Got It
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
