import Header from './sections/Header';
import Hero from './sections/Hero';
import About from './sections/About';
import Value from './sections/Value';
import Results from './sections/Results';
import Cases from './sections/Cases';
import Experience from './sections/Experience';
import Skills from './sections/Skills';
import Education from './sections/Education';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        
        {/* Divider */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-px bg-gray-100" />
        </div>
        
        <About />
        
        {/* Divider */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-px bg-gray-100" />
        </div>
        
        <Value />
        
        {/* Divider */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-px bg-gray-100" />
        </div>
        
        <Results />
        
        {/* Divider */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-px bg-gray-100" />
        </div>
        
        <Cases />
        
        {/* Divider */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-px bg-gray-100" />
        </div>
        
        <Experience />
        
        {/* Divider */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-px bg-gray-100" />
        </div>
        
        <Skills />
        
        {/* Divider */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-px bg-gray-100" />
        </div>
        
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
