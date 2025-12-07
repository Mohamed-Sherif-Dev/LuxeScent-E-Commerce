import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="bg-black/60 border-t border-white/10 backdrop-blur-xl mt-20">
      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-4 gap-10 text-white">

        {/* BRAND */}
        <div>
          <h2 className="text-3xl font-['Playfair_Display'] font-bold tracking-wide">
            LUXE <span className="text-yellow-400">SCENT</span>
          </h2>
          <p className="text-gray-400 mt-3 leading-relaxed">
            Luxury fragrances crafted with passion, elegance, and identity.
          </p>

          {/* SOCIALS */}
          <div className="flex items-center gap-4 mt-6">
            {[FaFacebookF, FaInstagram, FaTwitter, FaYoutube].map((Icon, i) => (
              <motion.a
                key={i}
                href="#"
                whileHover={{ scale: 1.2 }}
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center
                border border-white/20 hover:border-yellow-400 hover:text-yellow-400 transition"
              >
                <Icon size={18} />
              </motion.a>
            ))}
          </div>
        </div>

        {/* LINKS */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-yellow-400">Quick Links</h3>

          <ul className="space-y-3 text-gray-300">
            <li><Link to="/" className="hover:text-yellow-400 transition">Home</Link></li>
            <li><Link to="/collections" className="hover:text-yellow-400 transition">Collections</Link></li>
            <li><Link to="/products" className="hover:text-yellow-400 transition">Products</Link></li>
            <li><Link to="/blog" className="hover:text-yellow-400 transition">Blog</Link></li>
            <li><Link to="/about" className="hover:text-yellow-400 transition">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-yellow-400 transition">Contact Us</Link></li>
          </ul>
        </div>

        {/* SUPPORT */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-yellow-400">Support</h3>

          <ul className="space-y-3 text-gray-300">
            <li><a href="#" className="hover:text-yellow-400 transition">FAQ</a></li>
            <li><a href="#" className="hover:text-yellow-400 transition">Shipping Info</a></li>
            <li><a href="#" className="hover:text-yellow-400 transition">Return Policy</a></li>
            <li><a href="#" className="hover:text-yellow-400 transition">Terms & Conditions</a></li>
            <li><a href="#" className="hover:text-yellow-400 transition">Privacy Policy</a></li>
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-yellow-400">Contact</h3>

          <ul className="space-y-3 text-gray-300">
            <li>📍 Cairo — Egypt</li>
            <li>📞 +20 115 234 7789</li>
            <li>✉ support@luxescent.com</li>
          </ul>
        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="border-t border-white/10 py-5 text-center text-gray-400 text-sm">
        © {new Date().getFullYear()} Luxe Scent — All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;