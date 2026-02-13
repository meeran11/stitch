import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Verticals from './components/Verticals';
import Blueprint from './components/Blueprint';
import Process from './components/Process';
import Pricing from './components/Pricing';
import CTA from './components/CTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[#06080d] font-[Inter]">
      <Navbar />
      <main>
        <Hero />
        
        <Verticals />
        <Process />
        <Blueprint />
        <Stats />
        <Pricing />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
