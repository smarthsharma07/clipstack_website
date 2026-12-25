import { Download } from './components/Download';
import { Faq } from './components/Faq';
import { Features } from './components/Features';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { HowItWorks } from './components/HowItWorks';
import { Navbar } from './components/Navbar';
import { Privacy } from './components/Privacy';
import { Showcase } from './components/Showcase';

export function App() {
  return (
    <div className="page-shell">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <Showcase />
        <Features />
        <Privacy />
        <HowItWorks />
        <Download />
        <Faq />
      </main>
      <Footer />
    </div>
  );
}

export default App;
