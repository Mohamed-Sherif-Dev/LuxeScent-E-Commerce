import { motion } from "framer-motion";

const HeroSection = () => {
  const heroBottle =
    "https://i.pinimg.com/1200x/1f/5e/5d/1f5e5dd4d0ad3e1980be9ce1b2a0a20e.jpg";

  // FOG GIF ANIMATED
  const fogBg = "https://i.pinimg.com/originals/1c/1e/7f/1c1e7f3f4f4f4e2b5f4e4c4e4f4e4f4e.gif";

  const patternBg =
    "https://i.pinimg.com/736x/6d/4b/39/6d4b39139b148a283ef2ff682ceb2204.jpg";

  return (
    <section className="relative w-full h-screen overflow-hidden bg-black text-white">

      {/* Pattern Background */}
      <div
        className="absolute inset-0 opacity-[0.19]"
        style={{
          backgroundImage: `url(${patternBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      ></div>

      {/* Animated Fog Background */}
      <motion.div
        className="absolute inset-0 opacity-60 mix-blend-screen"
        style={{
          backgroundImage: `url(${fogBg})`,
          backgroundSize: "160%",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
        animate={{
          backgroundPosition: [
            "50% 50%",
            "48% 52%",
            "52% 48%",
            "50% 50%"
          ],
          opacity: [0.35, 0.6, 0.4, 0.55],
          scale: [1, 1.03, 1]
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* CONTENT */}
      <div className="relative z-10 max-w-7xl mx-auto h-full flex items-center px-6">

        <div className="max-w-2xl">
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold tracking-wide leading-tight"
          >
            Unleash Your <span className="text-yellow-400">Signature</span> Scent
          </motion.h1>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1 }}
            className="mt-6 text-gray-300 text-lg max-w-lg"
          >
            Discover luxury perfumes crafted with elegance and passion — where every scent tells a story.
          </motion.p>

          <motion.button
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.95 }}
            className="mt-8 bg-yellow-400 text-black px-8 py-3 rounded-md font-semibold shadow-xl hover:bg-yellow-300 transition"
          >
            Shop Now
          </motion.button>
        </div>

        {/* Perfume Bottle */}
        <motion.img
          src={heroBottle}
          alt="Perfume Bottle"
          className="hidden md:block absolute right-10 bottom-0 w-[420px] drop-shadow-[0_0_35px_rgba(255,255,255,0.25)]"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
        />
      </div>
    </section>
  );
};

export default HeroSection;