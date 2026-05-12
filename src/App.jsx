import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Sermons from './components/Sermons'
import Events from './components/Events'
import Gallery from './components/Gallery'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-charcoal text-[#F5F5F5] font-body selection:bg-baby-blue/30 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Sermons />
        <Events />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
