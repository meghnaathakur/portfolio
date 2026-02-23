import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import Footer from './components/Footer'
import NeuralBg from './components/NeuralBg'

export default function App() {
    return (
        <div className="app">
            <NeuralBg />
            <Navbar />
            <main>
                <Hero />
                <About />
                <Experience />
                <Projects />
                <Skills />
                <Certifications />
                <Contact />
            </main>
            <Footer />
        </div>
    )
}
