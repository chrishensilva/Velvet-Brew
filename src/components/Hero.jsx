import { useEffect, useRef } from 'react';
import cup from './cup.png';
const Hero = () => {
    const heroRef = useRef(null);
    const coffee3dRef = useRef(null);
    const scrollHintRef = useRef(null);

    useEffect(() => {
        const gsap = window.gsap;
        const ScrollTrigger = window.ScrollTrigger;
        if (!gsap) return;

        const mm = gsap.matchMedia();

        mm.add('(prefers-reduced-motion: no-preference)', () => {
            const ctx = gsap.context(() => {
                // Coffee 3D floating + subtle rotation loop
                gsap.to(coffee3dRef.current, {
                    y: -20,
                    rotateY: 15,
                    rotateX: 5,
                    duration: 3,
                    yoyo: true,
                    repeat: -1,
                    ease: 'sine.inOut',
                });

                // Intro timeline
                const tl = gsap.timeline({ delay: 0.2 });

                // Eyebrow fade in
                tl.to('.hero__eyebrow', { opacity: 1, duration: 0.6, ease: 'power2.out' })
                    // Headline word-by-word reveal
                    .to('.hero__headline-word-inner', {
                        y: '0%',
                        duration: 0.8,
                        stagger: 0.15,
                        ease: 'power3.out',
                    }, '-=0.2')
                    // Description
                    .to('.hero__description', { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out', y: 20 }, '-=0.3')
                    // Actions
                    .to('.hero__actions', { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out', y: 20 }, '-=0.3')
                    // Stats
                    .to('.hero__stats', { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out', y: 20 }, '-=0.3')
                    // 3D coffee cup
                    .to(coffee3dRef.current, { opacity: 1, scale: 1, duration: 0.8, ease: 'back.out(1.4)' }, '-=0.4')
                    // Scroll hint
                    .to(scrollHintRef.current, { opacity: 1, duration: 0.4 }, '-=0.1');

                // Parallax layers on scroll
                if (ScrollTrigger) {
                    gsap.to('.hero__bg', {
                        yPercent: 30,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: heroRef.current,
                            start: 'top top',
                            end: 'bottom top',
                            scrub: 1,
                        },
                    });
                }
            }, heroRef);

            return () => ctx.revert();
        });

        return () => mm.revert();
    }, []);

    const scrollToMenu = () => {
        document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section className="hero" ref={heroRef} id="hero">
            <div className="hero__bg">
                <img
                    className="hero__bg-img"
                    src="https://images.unsplash.com/photo-1509785307050-d4066910ec1e?w=1800&q=80&auto=format"
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                />
            </div>

            <div className="container">
                <div className="hero__content">
                    {/* Text Side */}
                    <div className="hero__text-side">
                        <div className="hero__eyebrow">
                            <span className="hero__eyebrow-line"></span>
                            <span className="hero__eyebrow-text">Est. 2018 · London</span>
                        </div>

                        <h1 className="hero__headline" aria-label="Where Every Sip Tells a Story">
                            <span className="hero__headline-word">
                                <span className="hero__headline-word-inner">Where Every</span>
                            </span>
                            <span className="hero__headline-word">
                                <span className="hero__headline-word-inner"><em>Sip</em> Tells a</span>
                            </span>
                            <span className="hero__headline-word">
                                <span className="hero__headline-word-inner">Story.</span>
                            </span>
                        </h1>

                        <p className="hero__description">
                            Handcrafted coffee, single-origin beans, and a space designed to make you feel at home. Visit us in Soho or order your favourites online.
                        </p>

                        <div className="hero__actions">
                            <a
                                className="btn-primary"
                                onClick={() => document.querySelector('#reservation')?.scrollIntoView({ behavior: 'smooth' })}
                                aria-label="Reserve your table"
                            >
                                <i className="fa-regular fa-calendar" aria-hidden="true"></i>
                                Reserve a Table
                            </a>
                            <a
                                className="btn-outline"
                                onClick={scrollToMenu}
                                aria-label="View our menu"
                            >
                                View Menu
                                <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
                            </a>
                        </div>

                        <div className="hero__stats">
                            <div>
                                <div className="hero__stat-number">18k+</div>
                                <div className="hero__stat-label">Happy Guests</div>
                            </div>
                            <div>
                                <div className="hero__stat-number">40+</div>
                                <div className="hero__stat-label">Brew Origins</div>
                            </div>
                            <div>
                                <div className="hero__stat-number">4.9★</div>
                                <div className="hero__stat-label">Avg. Rating</div>
                            </div>
                        </div>
                    </div>

                    {/* Cup Image Side */}
                    <div className="hero__3d-side">
                        <div
                            className="hero__cup-img-wrap"
                            ref={coffee3dRef}
                            style={{ opacity: 0, scale: 0.8 }}
                            aria-hidden="true"
                        >
                            <img
                                src={cup}
                                alt="Velvet Brew signature coffee cup"
                                className="hero__cup-img"
                                draggable="false"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Scroll Hint */}
            <div className="hero__scroll-hint" ref={scrollHintRef} aria-hidden="true">
                <span className="hero__scroll-text">Scroll</span>
                <div className="hero__scroll-line"></div>
            </div>
        </section>
    );
};

export default Hero;
