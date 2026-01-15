import React from 'react'
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeatureSection from './components/FeatureSection';
import Infobox from './components/Infobox';
import IndustryShowcase from './components/IndustryShowCase';
import ProductGrid from './components/ProductGrid';
import StateSection from './components/StateSection';
import ActionSection from './components/ActionSection';
import Footer from './components/Footer';
function App() {
  return (
    <div className="min-h-screen bg-[#001143] overflow-x-hidden">
      <Navbar />
      <Hero/>
      <div className="relative z-30 -mt-10 bg-white rounded-t-[50px] md:rounded-t-[100px] rounded-b-[60px] md:rounded-b-[100px] shadow-2xl overflow-hidden">
        <FeatureSection />
        <Infobox />
        <IndustryShowcase/>
      </div>
      <main className="pt-20"> 
        <ProductGrid />
        <StateSection />
        <ActionSection/>
        <Footer />
         
      </main>
    </div>
  );
}

export default App;