import React from 'react'
import HeroSection from '../components/HeroSection'
import FeaturedProducts from '../components/FeaturedProducts'
import PopularProducts from '../components/PopularProduacts'
import CollectionsSection from '../components/CollectionsSection'
import Fixedproducts from '../components/Fixedproducts'

const Home = () => {
  return (
    <div>
      <HeroSection />
      <FeaturedProducts />
       <CollectionsSection />
      <PopularProducts />
      <Fixedproducts />
    </div>
  )
}

export default Home