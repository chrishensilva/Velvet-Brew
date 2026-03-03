import { useState, useEffect } from 'react';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import Specialties from './components/Specialties';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Reservation from './components/Reservation';
import Footer from './components/Footer';

function App() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Register GSAP ScrollTrigger plugin
        const gsap = window.gsap;
        const ScrollTrigger = window.ScrollTrigger;
        if (gsap && ScrollTrigger) {
            gsap.registerPlugin(ScrollTrigger);
        }
    }, []);

    const handleLoaderComplete = () => {
        setLoading(false);
        // Ensure ScrollTrigger refreshes after loader exits
        setTimeout(() => {
            const ScrollTrigger = window.ScrollTrigger;
            if (ScrollTrigger) ScrollTrigger.refresh();
        }, 100);
    };

    return (
        <>
            {loading && <Loader onComplete={handleLoaderComplete} />}
            <div style={{ visibility: loading ? 'hidden' : 'visible' }}>
                <Navbar />
                <main>
                    <Hero />
                    <About />
                    <Menu />
                    <Specialties />
                    <Gallery />
                    <Testimonials />
                    <Reservation />
                </main>
                <Footer />
            </div>
        </>
    );
}

export default App;
