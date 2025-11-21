import React from 'react';
import Header from './Header';
import HeroSection from './HeroSection';
import AboutUs from './AboutUs';
import Flavors from './Flavors';
import Footer from './Footer';



function Home() {
  return (
    <div>
      <Header />       
      <HeroSection />   
      <AboutUs />       
      <Flavors />       
      <Footer />        
    </div>
  );
}

export default Home;