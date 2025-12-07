import React from 'react'
import { motion  } from 'framer-motion'
import ProductCard from './ProductCard'
import { useEffect , useState } from 'react'
import products from '../data/products'
import { supabase } from '../supabase/supabaseClient'

const FeaturedProducts =  () => {
    const [featured , setFeatured] = useState([])

    useEffect(()=>{
        const selected = products.slice(0, 8)
        setFeatured(selected)
    },[])
  return (
    <section className='max-w-7xl mx-auto px-6 py-20 text-black'>
        <motion.h2
        initial={{y: 20, opacity:0}}
        animate={{y: 0, opacity: 1}}
        transition={{duration: 0.6}}
        className='text-3xl md:text-5xl font-bold tracking-wide text-center font-["Playfair_Display"]  mb-12'
        >
        Featured <span className="text-yellow-400">Products</span>
        </motion.h2>

        {/* Product Grid */}
        <motion.div
        initial={{opacity: 0}}
        animate={{opacity: 1}}
        transition={{duration: 0.8, delay: 0.2}}
        className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8'
        >
            {featured.map((product)=>(
                <motion.div
                key={product.id}
                initial={{opacity: 0, y: 25}}
                whileInView={{opacity: 1 , y: 0}}
                transition={{duration: 0.6}}
                >
                    <ProductCard product={product} />
                </motion.div>
            ))}
        </motion.div>
    </section>
  )
}

export default FeaturedProducts