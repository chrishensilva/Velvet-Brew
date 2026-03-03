import { useEffect, useRef } from 'react';

const About = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        const gsap = window.gsap;
        const ScrollTrigger = window.ScrollTrigger;
        if (!gsap || !ScrollTrigger) return;

        const mm = gsap.matchMedia();
        mm.add('(prefers-reduced-motion: no-preference)', () => {
            const ctx = gsap.context(() => {
                // Section title slide-up
                gsap.from('.about .section-tag, .about .section-title, .about__quote', {
                    y: 40,
                    opacity: 0,
                    duration: 0.9,
                    stagger: 0.15,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 75%',
                    },
                });

                // Body text reveal
                gsap.from('.about__body', {
                    y: 30,
                    opacity: 0,
                    duration: 0.8,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: '.about__body',
                        start: 'top 80%',
                    },
                });

                // Values stagger
                gsap.from('.about__value', {
                    y: 20,
                    opacity: 0,
                    duration: 0.6,
                    stagger: 0.12,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: '.about__values',
                        start: 'top 80%',
                    },
                });

                // Image parallax
                gsap.from('.about__img-main', {
                    y: 60,
                    opacity: 0,
                    duration: 1,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: '.about__image-stack',
                        start: 'top 80%',
                    },
                });

                gsap.from('.about__img-accent', {
                    y: 80,
                    opacity: 0,
                    duration: 1,
                    delay: 0.2,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: '.about__image-stack',
                        start: 'top 80%',
                    },
                });

                // Parallax drift
                gsap.to('.about__img-main', {
                    y: -30,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top bottom',
                        end: 'bottom top',
                        scrub: 1.5,
                    },
                });
            }, sectionRef);

            return () => ctx.revert();
        });

        return () => mm.revert();
    }, []);

    return (
        <section className="about" id="about" ref={sectionRef}>
            <div className="container">
                <div className="about__inner">
                    {/* Image Stack */}
                    <div className="about__image-stack">
                        <img
                            className="about__img-main"
                            src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80&auto=format"
                            alt="Barista crafting a latte at Velvet Brew"
                            loading="lazy"
                        />
                        <img
                            className="about__img-accent"
                            src="https://images.unsplash.com/photo-1611854779393-1b2da9d400fe?w=600&q=80&auto=format"
                            alt="Our cozy cafe interior"
                            loading="lazy"
                        />
                        <div className="about__badge">
                            <span className="about__badge-year">7+</span>
                            <span className="about__badge-text">Years</span>
                        </div>
                    </div>

                    {/* Text */}
                    <div className="about__text-side">
                        <span className="section-tag">Our Story</span>
                        <h2 className="section-title dark">
                            Rooted in Craft,<br />Brewed with Soul
                        </h2>

                        <blockquote className="about__quote">
                            "Coffee is the quiet ritual that connects us."
                        </blockquote>

                        <p className="about__body">
                            Velvet Brew was born in 2018 from a simple belief: great coffee shouldn't be rushed. Founded in the heart of London's Soho by two lifelong coffee enthusiasts, we've spent years perfecting every detail — from sourcing single-origin beans to mastering the art of the pour.
                        </p>
                        <p className="about__body">
                            Our beans travel from the volcanic hills of Ethiopia, the misty highlands of Colombia, and the terraced farms of Guatemala. Each cup we serve carries the story of the land it came from.
                        </p>

                        <div className="about__values">
                            {[
                                { icon: 'fa-seedling', title: 'Ethically Sourced', text: 'Direct-trade relationships with 12 farms across 6 countries.' },
                                { icon: 'fa-fire', title: 'In-House Roasting', text: 'Small-batch roasted fresh every Tuesday morning.' },
                                { icon: 'fa-leaf', title: 'Eco-Conscious', text: 'Compostable packaging & carbon-neutral delivery.' },
                                { icon: 'fa-heart', title: 'Community First', text: 'A space that belongs to the neighbourhood.' },
                            ].map((v) => (
                                <div className="about__value" key={v.title}>
                                    <div className="about__value-icon">
                                        <i className={`fa-solid ${v.icon}`} aria-hidden="true"></i>
                                    </div>
                                    <div>
                                        <div className="about__value-title">{v.title}</div>
                                        <div className="about__value-text">{v.text}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
