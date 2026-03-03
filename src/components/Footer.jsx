import { useEffect, useRef } from 'react';

const Footer = () => {
    const footerRef = useRef(null);

    const scrollToSection = (href) => {
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        const gsap = window.gsap;
        const ScrollTrigger = window.ScrollTrigger;
        if (!gsap || !ScrollTrigger) return;

        const mm = gsap.matchMedia();
        mm.add('(prefers-reduced-motion: no-preference)', () => {
            const ctx = gsap.context(() => {
                gsap.from('.footer__inner > *', {
                    y: 30,
                    opacity: 0,
                    duration: 0.7,
                    stagger: 0.1,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: footerRef.current,
                        start: 'top 85%',
                    },
                });
            }, footerRef);

            return () => ctx.revert();
        });

        return () => mm.revert();
    }, []);

    return (
        <footer className="footer" id="footer" ref={footerRef}>
            <div className="container">
                <div className="footer__inner">
                    {/* Brand */}
                    <div>
                        <div
                            className="footer__brand-logo"
                            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                            aria-label="Velvet Brew - Back to top"
                            role="button"
                            tabIndex={0}
                        >
                            Velvet Brew
                        </div>
                        <p className="footer__brand-text">
                            Premium artisan coffee in the heart of Soho. Handcrafted, ethically sourced, and served with care since 2018.
                        </p>
                        <div className="footer__social" role="list" aria-label="Social media links">
                            {[
                                { icon: 'fa-instagram', label: 'Instagram', href: '#' },
                                { icon: 'fa-facebook-f', label: 'Facebook', href: '#' },
                                { icon: 'fa-x-twitter', label: 'X (Twitter)', href: '#' },
                                { icon: 'fa-tiktok', label: 'TikTok', href: '#' },
                            ].map((s) => (
                                <a
                                    key={s.label}
                                    className="footer__social-link"
                                    href={s.href}
                                    aria-label={s.label}
                                    role="listitem"
                                >
                                    <i className={`fa-brands ${s.icon}`} aria-hidden="true"></i>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Navigation */}
                    <div>
                        <h3 className="footer__col-title">Navigate</h3>
                        <ul className="footer__links" role="list">
                            {[
                                { label: 'Our Story', href: '#about' },
                                { label: 'Menu', href: '#menu' },
                                { label: 'Specialties', href: '#specialties' },
                                { label: 'Gallery', href: '#gallery' },
                                { label: 'Reservations', href: '#reservation' },
                            ].map((l) => (
                                <li key={l.label}>
                                    <a
                                        className="footer__link"
                                        onClick={() => scrollToSection(l.href)}
                                        aria-label={l.label}
                                        role="button"
                                        tabIndex={0}
                                    >
                                        {l.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="footer__col-title">Contact</h3>
                        <ul className="footer__links" role="list">
                            <li>
                                <a className="footer__link" href="tel:+442071234567" aria-label="Call us">
                                    +44 (0)20 7123 4567
                                </a>
                            </li>
                            <li>
                                <a className="footer__link" href="mailto:hello@velvetbrew.co.uk" aria-label="Email us">
                                    hello@velvetbrew.co.uk
                                </a>
                            </li>
                            <li>
                                <a
                                    className="footer__link"
                                    href="https://maps.google.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Get directions"
                                >
                                    14 Old Compton St, Soho, W1D 4TJ
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Hours */}
                    <div>
                        <h3 className="footer__col-title">Opening Hours</h3>
                        <div role="list">
                            {[
                                { day: 'Mon – Fri', time: '7:30 – 21:00' },
                                { day: 'Saturday', time: '8:00 – 22:00' },
                                { day: 'Sunday', time: '9:00 – 20:00' },
                            ].map((h) => (
                                <div className="footer__hours-item" key={h.day} role="listitem">
                                    <strong>{h.day}</strong>
                                    <span>{h.time}</span>
                                </div>
                            ))}
                            <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#4ade80', display: 'inline-block' }}></span>
                                <span style={{ fontSize: '0.8rem', color: 'rgba(245,237,227,0.5)' }}>Open now</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="footer__bottom">
                    <p className="footer__copy">
                        © {new Date().getFullYear()} Velvet Brew Ltd. All rights reserved.
                    </p>
                    <div className="footer__bottom-links">
                        <a className="footer__bottom-link" href="#">Privacy Policy</a>
                        <a className="footer__bottom-link" href="#">Terms of Service</a>
                        <a className="footer__bottom-link" href="#">Accessibility</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
