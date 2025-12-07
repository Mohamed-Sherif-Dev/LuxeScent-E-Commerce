import React from "react";
import { motion } from "framer-motion";
import herosection from "../assets/Gucci Guilty Pour Homme 90 ML EDT for Men_ The Signature of Modern Masculinity.jpeg"
import Men1 from "../assets/Men1.jpeg";
import Men2 from "../assets/Men2.jpeg";
import Men3 from "../assets/Men3.jpeg";

const About = () => {
  const teamImages = [Men1, Men2, Men3];
  return (
    <div className="text-white pt-32 pb-20">

      {/* HERO SECTION */}
      <section
        className="relative w-full h-[45vh] bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage:
            "url(https://i.pinimg.com/1200x/b0/87/65/b08765da354bf8ad148a635b91d9883b.jpg)",
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>

        <div className="relative text-center">
          <h1 className="text-5xl md:text-6xl font-['Playfair_Display'] font-bold">
            About <span className="text-yellow-400">Us</span>
          </h1>
          <p className="text-gray-300 mt-4 max-w-3xl mx-auto">
            Crafting luxury fragrances with unmatched elegance, passion, and
            timeless identity.
          </p>
        </div>
      </section>

      {/* ABOUT CONTENT */}
      <section className="max-w-7xl mx-auto px-6 mt-20 grid grid-cols-1 md:grid-cols-2 gap-14 items-center">

        {/* IMAGE */}
        <motion.img
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          src={herosection}
          alt="About Image"
          className="rounded-2xl shadow-xl object-cover w-full h-[430px] border border-white/10"
        />

        {/* TEXT */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-4xl font-['Playfair_Display'] font-bold mb-6">
            Who We <span className="text-yellow-400">Are</span>
          </h2>

          <p className="text-gray-800 leading-relaxed text-lg">
            At Luxe Scent, we believe every fragrance tells a story —  
            a story of elegance, passion, and identity.  
            Our perfumes are crafted using premium ingredients,  
            ensuring long-lasting aroma and luxurious experience.
          </p>

          <p className="text-gray-700 mt-5 leading-relaxed text-lg">
            Founded by perfume enthusiasts, our mission is to bring  
            world-class scents inspired by luxury, tradition, and modern style.
          </p>
        </motion.div>
      </section>

      {/* OUR VALUES */}
      <section className="max-w-7xl mx-auto px-6 mt-28">
        <h2 className="text-4xl font-['Playfair_Display'] font-bold text-center">
          Our <span className="text-yellow-400">Values</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-14">
          
          {/* CARD */}
          {[
            {
              title: "Premium Quality",
              text: "We select only the highest-grade ingredients for long-lasting, memorable scents.",
              icon: "💎",
            },
            {
              title: "Crafted with Passion",
              text: "Each bottle is created by experts who understand the art of luxury fragrances.",
              icon: "🔥",
            },
            {
              title: "Customer Experience",
              text: "Your satisfaction is our priority — elegance starts the moment you unbox.",
              icon: "✨",
            },
          ].map((box, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-black/40 border border-white/10 rounded-xl p-8 backdrop-blur-xl hover:border-yellow-400/30 transition shadow-lg"
            >
              <div className="text-4xl mb-4">{box.icon}</div>
              <h3 className="text-2xl font-semibold mb-2">{box.title}</h3>
              <p className="text-gray-300 leading-relaxed">{box.text}</p>
            </motion.div>
          ))}

        </div>
      </section>

      {/* TEAM (OPTIONAL) */}
      <section className="max-w-7xl mx-auto px-6 mt-28">
        <h2 className="text-4xl font-['Playfair_Display'] font-bold text-center">
          Meet Our <span className="text-yellow-400">Team</span>
        </h2>

        <p className="text-center text-gray-300 mt-4 max-w-2xl mx-auto">
          A team of passionate creators, designers, and fragrance experts who
          work together to bring luxury to life.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 mt-14">
          {[1, 2, 3].map((i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-black/30 border border-white/10 p-6 rounded-xl backdrop-blur-xl hover:border-yellow-400/30 transition"
            >
              <img
                src={teamImages[i - 1]}
                className="w-full h-[400px] object-cover rounded-lg"
              />

              <h3 className=" mt-4 text-xl font-['Playfair_Display'] font-semibold">
                Team Member {i}
              </h3>
              <p className="text-gray-900">Senior Perfume Specialist</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;