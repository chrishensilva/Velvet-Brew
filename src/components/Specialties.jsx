import { useEffect, useRef } from 'react';

const specialties = [
    {
        number: '01',
        name: 'Signature Cold Brew',
        tag: 'Cold & Refreshing',
        desc: 'Our Ethiopian blend steeped for 18 hours at 4°C. Smooth, dark, and naturally sweet — no sugar needed.',
        price: '£5.50',
        img: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800&q=80&auto=format',
    },
    {
        number: '02',
        name: 'The Velvet Flat White',
        tag: 'Our Signature',
        desc: 'A double ristretto with velvety microfoam — our namesake drink and the one that started it all. Order it, and you\'ll understand.',
        price: '£4.50',
        img: 'https://images.unsplash.com/photo-1557775619-f7b6b9b3e15f?w=800&q=80&auto=format',
    },
    {
        number: '03',
        name: 'Golden Spice Latte',
        tag: 'Seasonal Special',
        desc: 'Espresso, oat milk, turmeric, cardamom, and a whisper of black pepper. Warming, complex, unforgettable.',
        price: '£5.80',
        img: 'https://images.unsplash.com/photo-1607006344380-b6775a0824a7?w=800&q=80&auto=format',
    },
];

const Specialties = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        const gsap = window.gsap;
        const ScrollTrigger = window.ScrollTrigger;
        if (!gsap || !ScrollTrigger) return;

        const mm = gsap.matchMedia();
        mm.add('(prefers-reduced-motion: no-preference)', () => {
            const ctx = gsap.context(() => {
                gsap.from('.specialties .section-tag, .specialties .section-title', {
                    y: 40,
                    opacity: 0,
                    duration: 0.8,
                    stagger: 0.15,
                    ease: 'power3.out',
                    scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
                });

                gsap.from('.specialty-card', {
                    y: 60,
                    opacity: 0,
                    duration: 0.8,
                    stagger: 0.2,
                    ease: 'power3.out',
                    scrollTrigger: { trigger: '.specialties__grid', start: 'top 80%' },
                });
            }, sectionRef);

            return () => ctx.revert();
        });

        return () => mm.revert();
    }, []);

    return (
        <section className="specialties" id="specialties" ref={sectionRef}>
            <div className="container">
                <div className="specialties__header">
                    <span className="section-tag">Signature Drinks</span>
                    <h2 className="section-title dark">Our Three Pillars</h2>
                </div>

                <div className="specialties__grid">
                    {specialties.map((s) => (
                        <article className="specialty-card" key={s.number}>
                            <img
                                className="specialty-card__img"
                                src={s.img}
                                alt={s.name}
                                loading="lazy"
                            />
                            <div className="specialty-card__overlay" aria-hidden="true"></div>
                            <div className="specialty-card__content">
                                <div className="specialty-card__number" aria-hidden="true">{s.number}</div>
                                <span className="specialty-card__tag">{s.tag}</span>
                                <h3 className="specialty-card__name">{s.name}</h3>
                                <p className="specialty-card__desc">{s.desc}</p>
                                <div className="specialty-card__price">{s.price}</div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Specialties;
