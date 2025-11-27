import React from 'react';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import ThreePillars from './sections/ThreePillars';
import HowItWorks from './sections/HowItWorks';
import GymExperience from './sections/GymExperience';
import IsThisForYou from './sections/IsThisForYou';
import SuccessStories from './sections/SuccessStories';
import Pricing from './sections/Pricing';
import LeadCapture from './sections/LeadCapture';
import BlogPreview from './sections/BlogPreview';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <ThreePillars />
        <HowItWorks />
        <GymExperience />
        <IsThisForYou />
        <SuccessStories />
        <Pricing />
        <LeadCapture />
        <BlogPreview />
      </main>
      <Footer />
    </div>
  );
}

export default App;
