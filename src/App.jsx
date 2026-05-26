import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import ParticlesBackground from './components/ParticlesBackground';
import './App.css';

function App() {
  return (
    <div style={{ isolation: 'isolate' }}>
      <ParticlesBackground />
      <div className="app-container">
        <Header />
        <div className="content-wrapper">
          <Hero />
          <Projects />
          <Skills />
          <About />
          <Contact />
        </div>
      </div>
    </div>
  );
}

export default App;
