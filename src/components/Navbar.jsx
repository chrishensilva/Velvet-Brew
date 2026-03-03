import { useEffect, useRef, useState } from 'react';

const navLinks = [
    { label: 'Story', href: '#about' },
    { label: 'Menu', href: '#menu' },
    { label: 'Specialties', href: '#specialties' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Reserve', href: '#reservation' },
];

const Navbar = () => {
    const navRef = useRef(null);
    const [mobileOpen, setMobileOpen] = useState(false);
    const mobileMenuRef = useRef(null);

    useEffect(() => {
        const gsap = window.gsap;
        const ScrollTrigger = window.ScrollTrigger;
        if (!gsap || !ScrollTrigger) return;

        // Navbar scroll behavior
        ScrollTrigger.create({
            start: 'top -80',
            onEnter: () =>
                gsap.to(navRef.current, {
                    backgroundColor: 'rgba(13, 6, 2, 0.95)',
                    backdropFilter: 'blur(20px)',
                    padding: '0.8rem 0',
                    duration: 0.4,
                    ease: 'power2.out',
                }),
            onLeaveBack: () =>
                gsap.to(navRef.current, {
                    backgroundColor: 'transparent',
                    backdropFilter: 'blur(0px)',
                    padding: '1.5rem 0',
                    duration: 0.4,
                    ease: 'power2.out',
                }),
        });
    }, []);

    useEffect(() => {
        const gsap = window.gsap;
        if (!gsap || !mobileMenuRef.current) return;

        if (mobileOpen) {
            gsap.to(mobileMenuRef.current, {
                x: 0,
                duration: 0.5,
                ease: 'power3.out',
            });
        } else {
            gsap.to(mobileMenuRef.current, {
                x: '100%',
                duration: 0.4,
                ease: 'power3.in',
            });
        }
    }, [mobileOpen]);

    const scrollTo = (href) => {
        setMobileOpen(false);
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <>
            <nav className="navbar" ref={navRef} aria-label="Main navigation">
                <div className="container">
                    <div className="navbar__inner">
                        <a className="navbar__logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Velvet Brew Home">
                            Velvet Brew
                        </a>
                        <ul className="navbar__nav" role="list">
                            {navLinks.map((link) => (
                                <li key={link.href}>
                                    <a
                                        className="navbar__link"
                                        onClick={() => scrollTo(link.href)}
                                        aria-label={`Navigate to ${link.label}`}
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                        <a
                            className="navbar__cta"
                            onClick={() => scrollTo('#reservation')}
                            aria-label="Book a table"
                        >
                            Book a Table
                        </a>
                        <button
                            className="navbar__hamburger"
                            onClick={() => setMobileOpen(!mobileOpen)}
                            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                            aria-expanded={mobileOpen}
                        >
                            <span className="navbar__hamburger-line"></span>
                            <span className="navbar__hamburger-line"></span>
                            <span className="navbar__hamburger-line"></span>
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu */}
            <div
                ref={mobileMenuRef}
                className="mobile-menu"
                aria-hidden={!mobileOpen}
                style={{ transform: 'translateX(100%)' }}
            >
                <button
                    className="mobile-menu__close"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close menu"
                >
                    &times;
                </button>
                <ul className="mobile-menu__nav" role="list">
                    {navLinks.map((link) => (
                        <li key={link.href}>
                            <a
                                className="mobile-menu__link"
                                onClick={() => scrollTo(link.href)}
                            >
                                {link.label}
                            </a>
                        </li>
                    ))}
                    <li>
                        <a
                            className="mobile-menu__link btn-primary"
                            style={{ marginTop: '1rem' }}
                            onClick={() => scrollTo('#reservation')}
                        >
                            Book a Table
                        </a>
                    </li>
                </ul>
            </div>
        </>
    );
};

export default Navbar;
