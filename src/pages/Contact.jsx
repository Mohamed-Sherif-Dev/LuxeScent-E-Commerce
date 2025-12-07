import { motion } from "framer-motion";

const Contact = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-black/40 to-black text-white pt-28 pb-20 px-6">

      {/* TITLE */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center text-5xl font-['Playfair_Display'] font-bold"
      >
        Contact <span className="text-yellow-400">Us</span>
      </motion.h1>

      <p className="text-center text-gray-300 mt-4 max-w-2xl mx-auto">
        Have questions? We’d love to hear from you.  
        Our team usually responds within a few minutes.
      </p>

      {/* CONTENT */}
      <div className="max-w-6xl mx-auto mt-16 grid grid-cols-1 md:grid-cols-2 gap-12">

        {/* LEFT — INFO BOXES */}
        <div className="space-y-8">

          {/* Phone */}
          <motion.div
            whileHover={{ scale: 1.03 }}
            className="bg-black/40 border border-white/10 p-6 rounded-xl backdrop-blur-xl"
          >
            <h3 className="text-xl font-semibold text-yellow-400">Phone</h3>
            <p className="text-gray-300 mt-2">+20 115 234 7789</p>
          </motion.div>

          {/* Email */}
          <motion.div
            whileHover={{ scale: 1.03 }}
            className="bg-black/40 border border-white/10 p-6 rounded-xl backdrop-blur-xl"
          >
            <h3 className="text-xl font-semibold text-yellow-400">Email</h3>
            <p className="text-gray-300 mt-2">support@luxescent.com</p>
          </motion.div>

          {/* Location */}
          <motion.div
            whileHover={{ scale: 1.03 }}
            className="bg-black/40 border border-white/10 p-6 rounded-xl backdrop-blur-xl"
          >
            <h3 className="text-xl font-semibold text-yellow-400">Location</h3>
            <p className="text-gray-300 mt-2">Cairo — Egypt</p>
          </motion.div>

        </div>

        {/* RIGHT — FORM */}
        <motion.form
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-black/40 border border-white/10 p-8 rounded-xl backdrop-blur-xl space-y-6"
        >
          <input
            type="text"
            placeholder="Your Name"
            className="w-full bg-black/30 border border-white/20 p-3 rounded-lg text-white placeholder-gray-400"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full bg-black/30 border border-white/20 p-3 rounded-lg text-white placeholder-gray-400"
          />

          <textarea
            placeholder="Your Message"
            rows="5"
            className="w-full bg-black/30 border border-white/20 p-3 rounded-lg text-white placeholder-gray-400"
          ></textarea>

          <motion.button
            whileTap={{ scale: 0.95 }}
            whileHover={{ scale: 1.05 }}
            className="w-full py-3 bg-yellow-400 text-black font-semibold rounded-lg shadow-lg hover:bg-yellow-300 transition"
          >
            Send Message
          </motion.button>
        </motion.form>
      </div>
    </div>
  );
};

export default Contact;