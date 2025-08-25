import React from 'react'
import HeroSection from '../components/sections/HeroSection'
import Navbar from '../components/global/Navbar'
import Footer from '../components/global/Footer'

function Home({ onEngageUsClick }) {
  return (
    <div>
      <Navbar />
      <HeroSection onEngageUsClick={onEngageUsClick}/>
      <Footer />
    </div>
  )
}

export default Home
