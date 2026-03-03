import { useEffect, useRef } from 'react';

const galleryImages = [
    { src: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=900&q=80&auto=format', alt: 'Our warm cafe atmosphere in the morning' },
    { src: 'https://images.unsplash.com/photo-1559496417-e7f25cb247f3?w=600&q=80&auto=format', alt: 'Barista carefully pouring latte art' },
    { src: 'https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?w=700&q=80&auto=format', alt: 'A beautifully arranged pastry selection' },
    { src: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=700&q=80&auto=format', alt: 'Cozy window seat with warm coffee' },
    { src: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900&q=80&auto=format', alt: 'Our signature espresso being prepared' },
];

const Gallery = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        const gsap = window.gsap;
        const ScrollTrigger = window.ScrollTrigger;
        if (!gsap || !ScrollTrigger) return;

        const mm = gsap.matchMedia();
        mm.add('(prefers-reduced-motion: no-preference)', () => {
            const ctx = gsap.context(() => {
                gsap.from('.gallery .section-tag, .gallery .section-title', {
                    y: 40,
                    opacity: 0,
                    duration: 0.8,
                    stagger: 0.15,
                    ease: 'power3.out',
                    scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
                });

                gsap.from('.gallery__item', {
                    y: 50,
                    opacity: 0,
                    duration: 0.8,
                    stagger: 0.12,
                    ease: 'power3.out',
                    scrollTrigger: { trigger: '.gallery__grid', start: 'top 80%' },
                });

                // Parallax on gallery images
                gsap.utils.toArray('.gallery__item img').forEach((img) => {
                    gsap.to(img, {
                        yPercent: -15,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: img,
                            start: 'top bottom',
                            end: 'bottom top',
                            scrub: 1.5,
                        },
                    });
                });
            }, sectionRef);

            return () => ctx.revert();
        });

        return () => mm.revert();
    }, []);

    return (
        <section className="gallery" id="gallery" ref={sectionRef}>
            <div className="container">
                <div className="gallery__header">
                    <span className="section-tag">Atmosphere</span>
                    <h2 className="section-title">The Velvet Experience</h2>
                </div>

                <div className="gallery__grid" aria-label="Gallery of cafe atmosphere images">
                    {galleryImages.map((img, i) => (
                        <div className={`gallery__item gallery__item--${i + 1}`} key={i}>
                            <img src={img.src} alt={img.alt} loading="lazy" />
                            <div className="gallery__item__overlay" aria-hidden="true">
                                <div className="gallery__zoom">
                                    <i className="fa-solid fa-magnifying-glass-plus" aria-hidden="true"></i>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Gallery;
