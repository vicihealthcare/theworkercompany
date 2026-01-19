import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { QuoteForm } from './components/QuoteForm';
import { Features } from './components/Features';
import { Services } from './components/Services';
import { Companies } from './components/Companies';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <Hero />
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          <div className="lg:col-span-2">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">Unlock and Experience the Beauty of Choice</h2>
              <p className="text-gray-600 leading-relaxed">
                We work with only the most reputable insurance companies and employ a team of dedicated insurance professionals. We're committed to providing quality insurance services, and working hard to maintain long-term relationships with our clients.
              </p>
            </div>
            <Features />
          </div>
          <QuoteForm />
        </div>
      </div>
      <Services />
      <Companies />
      <Footer />
    </div>
  );
}

export default App;
