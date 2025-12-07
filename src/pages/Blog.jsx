import React from "react";
import blogPosts from "../data/blog";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const Blog = () => {
  return (
    <div className="text-black pt-32 pb-20 px-6 max-w-7xl mx-auto">

      {/* HERO */}
      <div className="text-center mb-16">
        <h1 className="text-5xl font-['Playfair_Display'] font-bold">
          Our <span className="text-yellow-400">Blog</span>
        </h1>
        <p className="text-gray-300 mt-4 text-lg">
          Discover the latest perfume trends, guides, and insights.
        </p>
      </div>

      {/* BLOG GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {blogPosts.map((post) => (
          <motion.div
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.03 }}
            className="bg-black/40 border border-white rounded-xl overflow-hidden backdrop-blur-lg shadow-lg"
          >
            <Link to={`/blog/${post.id}`}>
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-60 object-cover"
              />
            </Link>

            <div className="p-5">
              <p className="text-yellow-400 text-sm mb-1">{post.date}</p>

              <h2 className="text-xl font-semibold font-['Playfair_Display']">
                {post.title}
              </h2>

              <p className="text-white mt-3 text-sm">{post.excerpt}</p>

              <Link
                to={`/blog/${post.id}`}
                className="inline-block mt-4 text-yellow-400 font-semibold hover:underline"
              >
                Read More →
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Blog;