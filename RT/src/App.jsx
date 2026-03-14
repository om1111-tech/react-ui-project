import React from 'react'
import Navbar from './components/navbar';
import HeroSection from './components/HeroSection';
import Feature from './components/Feature';
import WorkFlow from './components/WorkFlow';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

const App=()=> {
  return (
    <>
      <Navbar />
      <div className="max-w-7xl mx-auto pt-20 px-6">
        <HeroSection />
      </div>
      <Feature />
      <WorkFlow />
      <Pricing />
      <Testimonials/>
      <Footer />
      
    </>
  );
}

export default App;