import React from 'react'
import Header from '../Components/LandingPage/Header'
import HeroSection from '../Components/LandingPage/HeroSection'
import Stats from '../Components/LandingPage/Stats'
import FeaturesSection from '../Components/LandingPage/FeaturesSection'
import HowItWorks from '../Components/LandingPage/HowItWorks'
import AiHighlight from '../Components/LandingPage/AiHighlight'
import Testimonial from '../Components/LandingPage/Testimonial'
import FinalCta from '../Components/LandingPage/FinalCta'
import Footer from '../Components/LandingPage/Footer'

function LandingPage() {
  return (
    <>
      <Header/>
      <HeroSection/>
      <Stats/>
      <FeaturesSection/>
      <HowItWorks/>
      <AiHighlight/>
      <Testimonial/>
      <FinalCta/>
      <Footer/>
    </>
  )
}

export default LandingPage
