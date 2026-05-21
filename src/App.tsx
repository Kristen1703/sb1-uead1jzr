import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import About from './components/About';
import HowItWorks from './components/HowItWorks';
import Gallery from './components/Gallery';
import CTA from './components/CTA';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

export default function App() {
  return (
    <div className="font-sans antialiased text-gray-900">
      <Navbar />
      <Hero />
      <Features />
      <About />
      <HowItWorks />
      <Gallery />
      <CTA />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
