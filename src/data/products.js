// src/data/products.js
import collections1 from "../assets/collections1.jpeg";
import collections2 from "../assets/collections2.jpeg";
import collection3 from "../assets/collections3.jpeg";
import collection4 from "../assets/collections4.jpeg";
import collection5 from "../assets/collections5.jpeg";
import collection6 from "../assets/collections6.jpeg";
import collection7 from "../assets/collections7.jpeg";
import collection8 from "../assets/collections8.jpeg";
import collection9 from "../assets/collections9.jpeg";
import collection10 from "../assets/collections10.jpeg";
import collection11 from "../assets/collections11.jpeg";
import collection12 from "../assets/collections12.jpeg";
import collection13 from "../assets/collections13.jpeg";
import collection14 from "../assets/collections14.jpeg";
import collection15 from "../assets/collections15.jpeg";
import collection16 from "../assets/collections16.jpeg";
import collection17 from "../assets/collections17.jpeg";
import collection18 from "../assets/collections18.jpeg";
import collection19 from "../assets/collections19.jpeg";
import collection20 from "../assets/collections20.jpeg";
import collection21 from "../assets/collections21.jpeg";
import collection22 from "../assets/collections22.jpeg";
import collection23 from "../assets/collections23.jpeg";
import collection24 from "../assets/collections24.jpeg";
import collection25 from "../assets/collections25.jpeg";
import collection26 from "../assets/collections26.jpeg";
import collection28 from "../assets/collections28.jpeg";
import collection29 from "../assets/collections29.jpeg";


const products = [
  // ===== MEN =====
  {
    id: 1,
    title: "Oud Noir Intense",
    price: 120,
    category: "Men",
    collection: "Men",
    image: collections1,
    description: "Warm oud with spicy depth and luxurious masculine finish.",
  },
  {
    id: 2,
    title: "Black Leather Parfum",
    price: 95,
    category: "Men",
    collection: "Best Sellers",
    image: collections2,
    description: "Bold leather fragrance with smoky undertones.",
  },
  {
    id: 3,
    title: "Royal Musk Supreme",
    price: 110,
    category: "Men",
    collection: "Luxury Line",
    image: collection3,
    description: "Fresh white musk blended with woody notes.",
  },
  {
    id: 4,
    title: "Midnight Blend",
    price: 85,
    category: "Men",
    collection: "Winter",
    image: collection4,
    description: "Dark oriental notes with premium spice.",
  },
  {
    id: 5,
    title: "Velvet Tobacco",
    price: 130,
    category: "Men",
    collection: "French",
    image: collection5,
    description: "Tobacco, vanilla, and smoky sweetness.",
  },

  // ===== WOMEN =====
  {
    id: 6,
    title: "Bloom Rose Essence",
    price: 90,
    category: "Women",
    collection: "Women",
    image: collection6,
    description: "Fresh floral rose with a soft musk finish.",
  },
  {
    id: 7,
    title: "White Jasmine Parfum",
    price: 75,
    category: "Women",
    collection: "Floral",
    image: collection7,
    description: "Elegant jasmine blended with creamy florals.",
  },
  {
    id: 8,
    title: "Silk Blossom",
    price: 85,
    category: "Women",
    collection: "Summer",
    image: collection8,
    description: "Soft floral perfume with a fruity touch.",
  },
  {
    id: 9,
    title: "Rose Delicate",
    price: 70,
    category: "Women",
    collection: "French",
    image: collection9,
    description: "Light rose, refreshing and gentle.",
  },
  {
    id: 10,
    title: "Golden Amber Femme",
    price: 105,
    category: "Women",
    collection: "Luxury Line",
    image: collection10,
    description: "Warm amber with sweet feminine notes.",
  },

  // ===== NICHE =====
  {
    id: 11,
    title: "Amber Nuit",
    price: 180,
    category: "Niche",
    collection: "French",
    image: collection11,
    description: "Exclusive amber with deep oriental richness.",
  },
  {
    id: 12,
    title: "Oud Royale Extrait",
    price: 250,
    category: "Niche",
    collection: "Limited Edition",
    image: collection12,
    description: "Premium oud with luxury dark wood.",
  },
  {
    id: 13,
    title: "Patchouli Dark Edition",
    price: 175,
    category: "Niche",
    collection: "Winter",
    image: collection13,
    description: "Earthy patchouli with smoky layers.",
  },
  {
    id: 14,
    title: "Saffron Leather",
    price: 230,
    category: "Niche",
    collection: "Niche",
    image: collection14,
    description: "Spicy saffron and signature leather mix.",
  },
  {
    id: 15,
    title: "Mystic Wood",
    price: 165,
    category: "Niche",
    collection: "Luxury Line",
    image: collection15,
    description: "Rare woods with atmospheric depth.",
  },

  // ===== OUD =====
  {
    id: 16,
    title: "Oud Al Sultan",
    price: 220,
    category: "Oud",
    collection: "Oud",
    image: collection16,
    description: "Dark oud inspired by Arabian heritage.",
  },
  {
    id: 17,
    title: "Oud Al Malaki",
    price: 190,
    category: "Oud",
    collection: "Best Sellers",
    image: collection17,
    description: "Royal oud with powerful long-lasting scent.",
  },
  {
    id: 18,
    title: "Black Oud Intense",
    price: 210,
    category: "Oud",
    collection: "Limited Edition",
    image: collection18,
    description: "Ultra-concentrated oud with smoky layers.",
  },
  {
    id: 19,
    title: "Oud Wood Premium",
    price: 195,
    category: "Oud",
    collection: "Winter",
    image: collection19,
    description: "Soft wood oud balanced with light musk.",
  },
  {
    id: 20,
    title: "Oud Supreme Musk",
    price: 240,
    category: "Oud",
    collection: "Luxury Line",
    image: collection20,
    description: "Elegant oud blend with sweet white musk.",
  },

  // ===== EXTRA (10) =====
  {
    id: 21,
    title: "Vanilla Woods",
    price: 140,
    category: "Niche",
    collection: "French",
    image: collection21,
    description: "Sweet vanilla with deep woody base.",
  },
  {
    id: 22,
    title: "Citrus Fresh",
    price: 65,
    category: "Men",
    collection: "Summer",
    image: collection22,
    description: "Fresh citrus ideal for daily wear.",
  },
  {
    id: 23,
    title: "Floral Dream",
    price: 85,
    category: "Women",
    collection: "Floral",
    image: collection23,
    description: "Light feminine floral blend.",
  },
  {
    id: 24,
    title: "Amber Rose Elixir",
    price: 150,
    category: "Niche",
    collection: "Luxury Line",
    image: collection24,
    description: "Amber and rose in a unique luxury mix.",
  },
  {
    id: 25,
    title: "White Oud",
    price: 200,
    category: "Oud",
    collection: "Oud",
    image: collection25,
    description: "Soft oud perfect for formal events.",
  },
  {
    id: 26,
    title: "Rose Musk",
    price: 95,
    category: "Women",
    collection: "Best Sellers",
    image: collection26,
    description: "Clean rose with soft musk.",
  },
  {
    id: 27,
    title: "Wood Spice",
    price: 110,
    category: "Men",
    collection: "Winter",
    image: collection6,
    description: "Spicy wood with warm masculine notes.",
  },
  {
    id: 28,
    title: "Royal Collection",
    price: 260,
    category: "Niche",
    collection: "Limited Edition",
    image: collection28,
    description: "Premium luxury extrait blend.",
  },
  {
    id: 29,
    title: "Silky Flower",
    price: 80,
    category: "Women",
    collection: "Summer",
    image: collection29,
    description: "Elegant floral perfume with soft sweetness.",
  },
  {
    id: 30,
    title: "Dark Amber Oud",
    price: 235,
    category: "Oud",
    collection: "Oud",
    image: collection4,
    description: "Strong oud mixed with deep amber.",
  },
];

export default products;