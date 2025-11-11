import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { WhyImportant } from './components/WhyImportant';
import { Testimonials } from './components/Testimonials';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Hero />
      <About />
      <Services />
      <WhyImportant />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
