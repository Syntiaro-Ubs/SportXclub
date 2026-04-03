import { motion } from "motion/react";
import { useState } from "react";
import { MapPin, Phone, Mail, Clock, DollarSign, Image, CheckCircle } from "lucide-react";
import { BloomReveal } from "../components/bloom-reveal";

export function TurfOnboarding() {
  const [formData, setFormData] = useState({
    turfName: "",
    ownerName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    sports: [],
    facilities: [],
    openingTime: "",
    closingTime: "",
    pricePerHour: "",
    description: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const sportsOptions = ["Football", "Cricket", "Basketball", "Badminton", "Tennis", "Volleyball"];
  const facilitiesOptions = ["Parking", "Changing Rooms", "Washrooms", "Cafeteria", "First Aid", "Lighting"];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckbox = (category, value) => {
    setFormData(prev => ({
      ...prev,
      [category]: prev[category].includes(value)
        ? prev[category].filter(item => item !== value)
        : [...prev[category], value]
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Coming Soon! Turf onboarding feature will be available shortly.');
    // setSubmitted(true);
    // Handle form submission logic here
  };

  if (submitted) {
    return (
      <main className="w-full min-h-screen pt-32 pb-20 bg-black">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-2xl mx-auto text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="w-24 h-24 bg-[#39ff14]/20 rounded-full flex items-center justify-center mx-auto mb-8"
            >
              <CheckCircle className="w-12 h-12 text-[#39ff14]" />
            </motion.div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Thank You for Registering!
            </h1>
            <p className="text-white/70 text-lg mb-8">
              We've received your turf details. Our team will review your submission and get back to you within 24-48 hours.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSubmitted(false)}
              className="px-8 py-3 bg-[#39ff14] text-black font-semibold rounded-full hover:bg-[#2dd60f] transition-colors"
            >
              Submit Another Turf
            </motion.button>
          </motion.div>
        </div>
      </main>
    );
  }

  return (
    <main className="w-full min-h-screen pt-32 pb-20 bg-black">
      <div className="container mx-auto px-6">
        <BloomReveal>
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-4xl md:text-6xl font-bold text-white mb-4"
              >
                List Your <span className="text-[#39ff14]">Turf</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-white/70 text-lg"
              >
                Join SportXClub and reach thousands of sports enthusiasts
              </motion.p>
            </div>

            {/* Form */}
            <motion.form
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              onSubmit={handleSubmit}
              className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 md:p-12"
            >
              {/* Basic Information */}
              <div className="mb-10">
                <h2 className="text-2xl font-bold text-white mb-6">Basic Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-white/80 mb-2 font-medium">Turf Name *</label>
                    <input
                      type="text"
                      name="turfName"
                      value={formData.turfName}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white focus:border-[#39ff14] focus:outline-none transition-colors"
                      placeholder="Enter turf name"
                    />
                  </div>
                  <div>
                    <label className="block text-white/80 mb-2 font-medium">Owner Name *</label>
                    <input
                      type="text"
                      name="ownerName"
                      value={formData.ownerName}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white focus:border-[#39ff14] focus:outline-none transition-colors"
                      placeholder="Enter owner name"
                    />
                  </div>
                </div>
              </div>

              {/* Contact Details */}
              <div className="mb-10">
                <h2 className="text-2xl font-bold text-white mb-6">Contact Details</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-white/80 mb-2 font-medium">
                      <Mail className="w-4 h-4 inline mr-2" />
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white focus:border-[#39ff14] focus:outline-none transition-colors"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-white/80 mb-2 font-medium">
                      <Phone className="w-4 h-4 inline mr-2" />
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white focus:border-[#39ff14] focus:outline-none transition-colors"
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </div>
                </div>
              </div>

              {/* Location */}
              <div className="mb-10">
                <h2 className="text-2xl font-bold text-white mb-6">
                  <MapPin className="w-6 h-6 inline mr-2" />
                  Location
                </h2>
                <div className="space-y-6">
                  <div>
                    <label className="block text-white/80 mb-2 font-medium">Address *</label>
                    <input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white focus:border-[#39ff14] focus:outline-none transition-colors"
                      placeholder="Street address"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <label className="block text-white/80 mb-2 font-medium">City *</label>
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white focus:border-[#39ff14] focus:outline-none transition-colors"
                        placeholder="City"
                      />
                    </div>
                    <div>
                      <label className="block text-white/80 mb-2 font-medium">State *</label>
                      <input
                        type="text"
                        name="state"
                        value={formData.state}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white focus:border-[#39ff14] focus:outline-none transition-colors"
                        placeholder="State"
                      />
                    </div>
                    <div>
                      <label className="block text-white/80 mb-2 font-medium">Pincode *</label>
                      <input
                        type="text"
                        name="pincode"
                        value={formData.pincode}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white focus:border-[#39ff14] focus:outline-none transition-colors"
                        placeholder="Pincode"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Sports Available */}
              <div className="mb-10">
                <h2 className="text-2xl font-bold text-white mb-6">Sports Available *</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {sportsOptions.map((sport) => (
                    <label
                      key={sport}
                      className="flex items-center gap-3 p-4 bg-white/5 border border-white/20 rounded-lg cursor-pointer hover:border-[#39ff14] transition-colors"
                    >
                      <input
                        type="checkbox"
                        checked={formData.sports.includes(sport)}
                        onChange={() => handleCheckbox("sports", sport)}
                        className="w-5 h-5 accent-[#39ff14]"
                      />
                      <span className="text-white/80">{sport}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Facilities */}
              <div className="mb-10">
                <h2 className="text-2xl font-bold text-white mb-6">Facilities</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {facilitiesOptions.map((facility) => (
                    <label
                      key={facility}
                      className="flex items-center gap-3 p-4 bg-white/5 border border-white/20 rounded-lg cursor-pointer hover:border-[#39ff14] transition-colors"
                    >
                      <input
                        type="checkbox"
                        checked={formData.facilities.includes(facility)}
                        onChange={() => handleCheckbox("facilities", facility)}
                        className="w-5 h-5 accent-[#39ff14]"
                      />
                      <span className="text-white/80">{facility}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Timing & Pricing */}
              <div className="mb-10">
                <h2 className="text-2xl font-bold text-white mb-6">Timing & Pricing</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-white/80 mb-2 font-medium">
                      <Clock className="w-4 h-4 inline mr-2" />
                      Opening Time *
                    </label>
                    <input
                      type="time"
                      name="openingTime"
                      value={formData.openingTime}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white focus:border-[#39ff14] focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-white/80 mb-2 font-medium">
                      <Clock className="w-4 h-4 inline mr-2" />
                      Closing Time *
                    </label>
                    <input
                      type="time"
                      name="closingTime"
                      value={formData.closingTime}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white focus:border-[#39ff14] focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-white/80 mb-2 font-medium">
                      <DollarSign className="w-4 h-4 inline mr-2" />
                      Price per Hour *
                    </label>
                    <input
                      type="number"
                      name="pricePerHour"
                      value={formData.pricePerHour}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white focus:border-[#39ff14] focus:outline-none transition-colors"
                      placeholder="₹"
                    />
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="mb-10">
                <h2 className="text-2xl font-bold text-white mb-6">Description</h2>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="5"
                  className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white focus:border-[#39ff14] focus:outline-none transition-colors resize-none"
                  placeholder="Tell us about your turf, special features, rules, etc."
                />
              </div>

              {/* Submit Button */}
              <div className="flex justify-center">
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-16 py-4 bg-[#39ff14] text-black font-bold text-lg rounded-full hover:bg-[#2dd60f] transition-colors"
                >
                  Submit for Review
                </motion.button>
              </div>
            </motion.form>
          </div>
        </BloomReveal>
      </div>
    </main>
  );
}
