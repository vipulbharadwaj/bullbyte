import React from 'react'
import Hero from '../components/Hero'
import { Helmet } from 'react-helmet'
import HowItWorks from '../components/HowItWorks'
import Pricing from '../components/Pricing'
import Testimonials from '../components/Testimonials'
import About from '../components/About'
import FAQ from '../components/FAQ'
import Contact from '../components/Contact'
import Footer from '../components/Footer'
import Header from '../components/Header'

const Home = () => {
  return (
       <div className="min-h-screen bg-gray-900 text-gray-100">

      <Helmet>
        <title>BullByte - Invest Smarter</title>
        <meta name="description" content="BullByte - Your gateway to smart stock investments." />
      </Helmet>
      <Header/>
      <Hero/>
      <HowItWorks/>
      <Pricing/>
      <About/>
        <Testimonials/>
        <FAQ/>
        <Contact/>
        <Footer/>
    </div>
  )
}

export default Home
