import React from 'react'
import HeroSection from '../components/sections/HeroSection'
import Navbar from '../components/global/Navbar'
import Footer from '../components/global/Footer'

interface HomeProps {
  onEngageUsClick: () => void;
}
function Home({ onEngageUsClick }: HomeProps) {
  return (
    <div>
      <Navbar />
      <HeroSection onEngageUsClick={onEngageUsClick}/>
      <Footer />
    </div>
  )
}

export default Home
