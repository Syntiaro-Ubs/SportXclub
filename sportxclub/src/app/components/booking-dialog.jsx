import { motion, AnimatePresence } from "motion/react";
import { X, Calendar, Clock, Users, IndianRupee, MapPin, CheckCircle2 } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { useState } from "react";

const timeSlots = [
  "06:00 AM", "07:00 AM", "08:00 AM", "09:00 AM", "10:00 AM", "11:00 AM",
  "12:00 PM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM",
  "06:00 PM", "07:00 PM", "08:00 PM", "09:00 PM", "10:00 PM",
];

export function BookingDialog({ isOpen, onClose, turf }) {
  const [bookingType, setBookingType] = useState("hourly");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [duration, setDuration] = useState(1);
  const [players, setPlayers] = useState(10);
  const [isSuccess, setIsSuccess] = useState(false);

  // Pricing Logic
  const baseHourlyPrice = turf?.price || 1200;
  let multiplier = 1;
  let discount = 0; // percentage
  let typeLabel = "Hour";

  if (bookingType === "hourly") {
    multiplier = 1;
    discount = 0;
    typeLabel = "Hour";
  } else if (bookingType === "monthly") {
    multiplier = 30; // 30 days
    discount = 0.2; // 20% discount for monthly commitments
    typeLabel = "Month";
  } else if (bookingType === "yearly") {
    multiplier = 365; // 365 days
    discount = 0.4; // 40% discount for yearly commitments
    typeLabel = "Year";
  }

  const subTotal = baseHourlyPrice * duration * multiplier;
  const discountAmount = subTotal * discount;
  const totalPrice = Math.round(subTotal - discountAmount);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedDate || !selectedTime) return;
    
    // Show coming soon message
    alert('Coming Soon! Booking feature will be available shortly.');
    // setIsSuccess(true);
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      onClose();
      // Reset form
      setBookingType("hourly");
      setSelectedDate("");
      setSelectedTime("");
      setDuration(1);
    }, 2500);
  };

  if (!turf) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/90 backdrop-blur-md z-50"
          />

          {/* Dialog */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", duration: 0.6, bounce: 0.3 }}
              className="bg-[#0a0a0a] border border-[#39ff14]/20 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto pointer-events-auto shadow-[0_0_50px_rgba(57,255,20,0.1)] relative"
            >
              {isSuccess ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-16 flex flex-col items-center justify-center text-center h-[60vh]"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", delay: 0.2, bounce: 0.5 }}
                    className="w-24 h-24 bg-[#39ff14]/20 rounded-full flex items-center justify-center mb-6"
                  >
                    <CheckCircle2 className="w-12 h-12 text-[#39ff14]" />
                  </motion.div>
                  <h3 className="text-3xl font-bold text-white mb-2 tracking-tight">Booking Confirmed!</h3>
                  <p className="text-white/60 text-lg">
                    Your {bookingType} slot at {turf.name} is locked in. Get ready to play.
                  </p>
                </motion.div>
              ) : (
                <>
                  {/* Header Image */}
                  <div className="relative h-56 overflow-hidden rounded-t-3xl">
                    <img
                      src={turf.image}
                      alt={turf.name}
                      className="w-full h-full object-cover scale-105 hover:scale-100 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/50 to-transparent" />
                    
                    <button
                      onClick={onClose}
                      className="absolute top-4 right-4 bg-black/40 backdrop-blur-md p-2.5 rounded-full hover:bg-[#39ff14] hover:text-black text-white transition-all duration-300 border border-white/10 hover:border-[#39ff14]"
                    >
                      <X className="w-5 h-5" />
                    </button>

                    <div className="absolute bottom-6 left-6 right-6">
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#39ff14]/20 border border-[#39ff14]/30 text-[#39ff14] text-xs font-semibold uppercase tracking-wider mb-3">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#39ff14] animate-pulse" />
                        Available Now
                      </div>
                      <h2 className="text-3xl font-bold text-white mb-2 tracking-tight">{turf.name}</h2>
                      <div className="flex items-center gap-2 text-white/70">
                        <MapPin className="w-4 h-4 text-[#39ff14]" />
                        <span className="text-sm font-medium">{turf.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Form */}
                  <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-8">
                    
                    {/* Booking Type Selector */}
                    <div className="space-y-3">
                      <Label className="text-white text-sm uppercase tracking-wider font-semibold">Select Booking Plan</Label>
                      <div className="grid grid-cols-3 gap-3">
                        {[
                          { id: "hourly", label: "Hourly", sub: "Pay as you play" },
                          { id: "monthly", label: "Monthly", sub: "Save 20%" },
                          { id: "yearly", label: "Yearly", sub: "Save 40%" }
                        ].map((type) => (
                          <button
                            key={type.id}
                            type="button"
                            onClick={() => setBookingType(type.id)}
                            className={`relative flex flex-col items-center justify-center p-4 rounded-2xl border transition-all duration-300 ${
                              bookingType === type.id
                                ? "bg-transparent border-transparent"
                                : "bg-white/5 border-white/10 hover:border-white/20 hover:bg-white/10"
                            }`}
                          >
                            <span className={`relative z-10 font-bold text-lg ${bookingType === type.id ? "text-[#39ff14]" : "text-white"}`}>
                              {type.label}
                            </span>
                            <span className={`relative z-10 text-xs mt-1 ${bookingType === type.id ? "text-[#39ff14]/80" : "text-white/40"}`}>
                              {type.sub}
                            </span>
                            {bookingType === type.id && (
                              <motion.div 
                                layoutId="active-tab" 
                                className="absolute inset-0 rounded-2xl border-2 border-[#39ff14] bg-[#39ff14]/10 shadow-[0_0_20px_rgba(57,255,20,0.15)] pointer-events-none" 
                                initial={false} 
                                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }} 
                              />
                            )}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Date Selection */}
                      <div className="space-y-3">
                        <Label className="text-white flex items-center gap-2 text-sm uppercase tracking-wider font-semibold">
                          <Calendar className="w-4 h-4 text-[#39ff14]" />
                          {bookingType === "hourly" ? "Select Date" : "Start Date"}
                        </Label>
                        <Input
                          type="date"
                          value={selectedDate}
                          onChange={(e) => setSelectedDate(e.target.value)}
                          required
                          className="bg-white/5 border-white/10 text-white h-12 rounded-xl focus:border-[#39ff14] focus:ring-1 focus:ring-[#39ff14]/50 transition-all"
                        />
                      </div>

                      {/* Number of Players */}
                      <div className="space-y-3">
                        <Label className="text-white flex items-center gap-2 text-sm uppercase tracking-wider font-semibold">
                          <Users className="w-4 h-4 text-[#39ff14]" />
                          Squad Size
                        </Label>
                        <Input
                          type="number"
                          value={players}
                          onChange={(e) => setPlayers(Number(e.target.value))}
                          min="1"
                          max="22"
                          className="bg-white/5 border-white/10 text-white h-12 rounded-xl focus:border-[#39ff14] focus:ring-1 focus:ring-[#39ff14]/50 transition-all"
                        />
                      </div>
                    </div>

                    {/* Time Slots */}
                    <div className="space-y-3">
                      <Label className="text-white flex items-center gap-2 text-sm uppercase tracking-wider font-semibold">
                        <Clock className="w-4 h-4 text-[#39ff14]" />
                        Preferred Time Slot
                      </Label>
                      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
                        {timeSlots.map((time) => (
                          <button
                            key={time}
                            type="button"
                            onClick={() => setSelectedTime(time)}
                            className={`py-2 px-1 rounded-lg border transition-all text-xs font-medium ${
                              selectedTime === time
                                ? "bg-[#39ff14] text-black border-[#39ff14] shadow-[0_0_15px_rgba(57,255,20,0.3)]"
                                : "bg-white/5 text-white/70 border-white/10 hover:border-white/30 hover:bg-white/10"
                            }`}
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Duration */}
                    <div className="space-y-3">
                      <Label className="text-white text-sm uppercase tracking-wider font-semibold">
                        Hours Per {bookingType === "hourly" ? "Session" : "Day"}
                      </Label>
                      <div className="flex gap-3">
                        {[1, 2, 3, 4].map((hours) => (
                          <button
                            key={hours}
                            type="button"
                            onClick={() => setDuration(hours)}
                            className={`flex-1 py-3 rounded-xl border transition-all font-semibold ${
                              duration === hours
                                ? "bg-[#39ff14] text-black border-[#39ff14]"
                                : "bg-white/5 text-white border-white/10 hover:border-white/30 hover:bg-white/10"
                            }`}
                          >
                            {hours} {hours === 1 ? "HR" : "HRS"}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Price Summary */}
                    <div className="bg-white/5 rounded-2xl p-5 border border-white/10 relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-[#39ff14]/10 rounded-full blur-[40px] pointer-events-none" />
                      
                      <div className="space-y-3 relative z-10">
                        <div className="flex justify-between items-center text-sm">
                          <span className="text-white/60">Base Rate (per hour)</span>
                          <div className="flex items-center gap-1 text-white/90">
                            <IndianRupee className="w-3.5 h-3.5" />
                            <span>{baseHourlyPrice.toLocaleString()}</span>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center text-sm">
                          <span className="text-white/60">Schedule</span>
                          <span className="text-white/90">{duration} hrs × {multiplier} {multiplier === 1 ? "day" : "days"}</span>
                        </div>

                        {discount > 0 && (
                          <div className="flex justify-between items-center text-sm text-[#39ff14]">
                            <span>Package Discount ({(discount * 100).toFixed(0)}%)</span>
                            <div className="flex items-center gap-1">
                              <span>-</span>
                              <IndianRupee className="w-3.5 h-3.5" />
                              <span>{Math.round(discountAmount).toLocaleString()}</span>
                            </div>
                          </div>
                        )}

                        <div className="border-t border-white/10 pt-3 mt-1">
                          <div className="flex justify-between items-end">
                            <div>
                              <span className="text-white font-semibold block text-lg">Total Investment</span>
                              <span className="text-[#39ff14]/70 text-xs font-medium uppercase tracking-wider block mt-0.5">
                                For 1 {typeLabel}
                              </span>
                            </div>
                            <div className="flex items-start gap-1 text-[#39ff14] font-bold text-3xl tracking-tight">
                              <IndianRupee className="w-6 h-6 mb-1" />
                              <span>{totalPrice.toLocaleString()}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Submit Button */}
                    <Button
                      type="submit"
                      disabled={!selectedDate || !selectedTime}
                      className="w-full h-14 bg-gradient-to-r from-[#39ff14] to-[#2dd60f] hover:opacity-90 text-black font-bold text-lg rounded-xl shadow-[0_0_30px_rgba(57,255,20,0.3)] transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.02] active:scale-[0.98]"
                    >
                      {bookingType === "hourly" ? "Confirm Slot" : `Lock In ${typeLabel}ly Plan`}
                    </Button>
                  </form>
                </>
              )}
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
