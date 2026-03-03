import { useEffect, useRef } from 'react';

const testimonials = [
    {
        text: '"The flat white here is genuinely the best in London. I\'ve been coming every morning for three years and it never disappoints."',
        name: 'Sophie Harrington',
        role: 'Food Blogger',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80&auto=format',
        stars: 5,
    },
    {
        text: '"The atmosphere is unlike anywhere else in Soho — warm, unpretentious, and the kind of place you never want to leave."',
        name: 'James Whitfield',
        role: 'Architect',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80&auto=format',
        stars: 5,
    },
    {
        text: '"Their cold brew is dangerously good. I\'ve tried to replicate it at home and it\'s impossible. Guess I\'ll just keep coming back."',
        name: 'Priya Sharma',
        role: 'UX Designer',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80&auto=format',
        stars: 5,
    },
    {
        text: '"Found Velvet Brew during a work trip and it made the whole week. The almond croissant and pour-over are a perfect pairing."',
        name: 'Marcus DeLeon',
        role: 'Editor',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80&auto=format',
        stars: 5,
    },
    {
        text: '"Everything is sourced with care and it shows. This is what ethical, quality coffee looks like."',
        name: 'Clara Novak',
        role: 'Sustainability Consultant',
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&q=80&auto=format',
        stars: 5,
    },
    {
        text: '"Velvet Brew hosted our team morning. The barista talk on origins was fascinating. Coffee and community — that\'s rare."',
        name: 'Tom Bradley',
        role: 'Product Manager',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80&auto=format',
        stars: 5,
    },
];

// Duplicate for seamless loop
const allTestimonials = [...testimonials, ...testimonials];

const Testimonials = () => {
    const sectionRef = useRef(null);
    const trackRef = useRef(null);
    const animRef = useRef(null);

    useEffect(() => {
        const gsap = window.gsap;
        const ScrollTrigger = window.ScrollTrigger;
        if (!gsap) return;

        const mm = gsap.matchMedia();
        mm.add('(prefers-reduced-motion: no-preference)', () => {
            const ctx = gsap.context(() => {
                // Section title
                gsap.from('.testimonials .section-tag, .testimonials .section-title', {
                    y: 40,
                    opacity: 0,
                    duration: 0.8,
                    stagger: 0.15,
                    ease: 'power3.out',
                    scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
                });

                // Horizontal auto-scroll
                const track = trackRef.current;
                if (!track) return;

                const totalWidth = track.scrollWidth / 2;

                animRef.current = gsap.to(track, {
                    x: -totalWidth,
                    duration: 40,
                    ease: 'none',
                    repeat: -1,
                    modifiers: {
                        x: gsap.utils.unitize((x) => parseFloat(x) % totalWidth),
                    },
                });

                // Pause on hover
                track.parentElement?.addEventListener('mouseenter', () => animRef.current?.pause());
                track.parentElement?.addEventListener('mouseleave', () => animRef.current?.resume());
            }, sectionRef);

            return () => ctx.revert();
        });

        return () => mm.revert();
    }, []);

    return (
        <section className="testimonials" id="testimonials" ref={sectionRef}>
            <div className="container">
                <div className="testimonials__header">
                    <span className="section-tag">Testimonials</span>
                    <h2 className="section-title dark">What Our Guests Say</h2>
                </div>
            </div>

            <div className="testimonials__track-wrap">
                <div className="testimonials__track" ref={trackRef} aria-live="off">
                    {allTestimonials.map((t, i) => (
                        <article className="testimonial-card" key={i} aria-label={`Testimonial from ${t.name}`}>
                            <div className="testimonial-card__stars" aria-label={`${t.stars} stars`}>
                                {Array.from({ length: t.stars }).map((_, j) => (
                                    <i key={j} className="fa-solid fa-star" aria-hidden="true"></i>
                                ))}
                            </div>
                            <p className="testimonial-card__text">{t.text}</p>
                            <div className="testimonial-card__author">
                                <img
                                    className="testimonial-card__avatar"
                                    src={t.avatar}
                                    alt={`Photo of ${t.name}`}
                                    loading="lazy"
                                />
                                <div>
                                    <div className="testimonial-card__name">{t.name}</div>
                                    <div className="testimonial-card__role">{t.role}</div>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
