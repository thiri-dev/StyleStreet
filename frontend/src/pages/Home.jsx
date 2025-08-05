import React from 'react'
import Hero from '../components/Hero'
import LatestCollections from '../components/LatestCollections'
import BestSeller from '../components/BestSeller'
import OurPolicy from '../components/OurPolicy'
import OurNewsletter from '../components/OurNewsletter'

const Home = () => {
  return (
    <div>
      <Hero />
      <OurPolicy />
      <LatestCollections />
      <BestSeller />
      <OurNewsletter />
    </div>
  )
}

export default Home
