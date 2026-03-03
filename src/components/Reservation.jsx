import { useEffect, useRef, useState } from 'react';

const Reservation = () => {
    const sectionRef = useRef(null);
    const [submitted, setSubmitted] = useState(false);
    const [form, setForm] = useState({
        name: '',
        email: '',
        date: '',
        time: '',
        guests: '',
        message: '',
    });

    useEffect(() => {
        const gsap = window.gsap;
        const ScrollTrigger = window.ScrollTrigger;
        if (!gsap || !ScrollTrigger) return;

        const mm = gsap.matchMedia();
        mm.add('(prefers-reduced-motion: no-preference)', () => {
            const ctx = gsap.context(() => {
                gsap.from('.reservation .section-tag, .reservation .section-title, .reservation__body, .reservation__feature', {
                    y: 40,
                    opacity: 0,
                    duration: 0.8,
                    stagger: 0.12,
                    ease: 'power3.out',
                    scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
                });

                gsap.from('.reservation__form', {
                    y: 60,
                    opacity: 0,
                    duration: 1,
                    ease: 'power3.out',
                    scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
                });

                // CTA button pulse
                const cta = sectionRef.current?.querySelector('.form__submit');
                if (cta) {
                    const enterAnim = () =>
                        gsap.to(cta, { scale: 1.05, duration: 0.3, ease: 'power2.out' });
                    const leaveAnim = () =>
                        gsap.to(cta, { scale: 1, duration: 0.3, ease: 'power2.out' });
                    cta.addEventListener('mouseenter', enterAnim);
                    cta.addEventListener('mouseleave', leaveAnim);
                }
            }, sectionRef);

            return () => ctx.revert();
        });

        return () => mm.revert();
    }, []);

    const handleChange = (e) => {
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        const gsap = window.gsap;
        if (gsap) {
            gsap.from('.reservation__success', {
                scale: 0.8,
                opacity: 0,
                duration: 0.5,
                ease: 'back.out(1.7)',
            });
        }
    };

    return (
        <section className="reservation" id="reservation" ref={sectionRef}>
            <div className="reservation__glow" aria-hidden="true"></div>
            <div className="container">
                <div className="reservation__inner">
                    <div className="reservation__text">
                        <span className="section-tag">Reservations</span>
                        <h2 className="section-title">Reserve Your Table</h2>
                        <p className="reservation__body">
                            Whether it's a quiet morning solo or a celebratory brunch with friends, we'll make sure your table is ready. We take bookings up to 30 days in advance.
                        </p>
                        <div className="reservation__features">
                            {[
                                { icon: 'fa-clock', text: 'Available 7 days a week, 7:30am – 9pm' },
                                { icon: 'fa-users', text: 'Groups up to 12 — private events on request' },
                                { icon: 'fa-check-circle', text: 'Instant confirmation by email' },
                                { icon: 'fa-ban', text: 'Free cancellation up to 2 hours before' },
                            ].map((f) => (
                                <div className="reservation__feature" key={f.text}>
                                    <i className={`fa-solid ${f.icon}`} aria-hidden="true"></i>
                                    <span>{f.text}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="reservation__form">
                        {submitted ? (
                            <div className="reservation__success" style={{ textAlign: 'center', padding: '3rem 2rem' }}>
                                <div style={{ fontSize: '3rem', marginBottom: '1rem' }} aria-hidden="true">☕</div>
                                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', color: 'var(--color-gold)', marginBottom: '1rem' }}>
                                    We'll See You Soon!
                                </h3>
                                <p style={{ color: 'rgba(245,237,227,0.7)', lineHeight: 1.7 }}>
                                    Your reservation is confirmed. Check your inbox for a confirmation email. We look forward to welcoming you at Velvet Brew.
                                </p>
                                <button
                                    className="btn-primary"
                                    style={{ marginTop: '2rem' }}
                                    onClick={() => setSubmitted(false)}
                                >
                                    Make Another Booking
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} noValidate>
                                <h3 className="form__title">Book a Table</h3>
                                <div className="form__grid">
                                    <div className="form__group">
                                        <label className="form__label" htmlFor="res-name">Full Name</label>
                                        <input
                                            id="res-name"
                                            className="form__input"
                                            type="text"
                                            name="name"
                                            placeholder="Jane Smith"
                                            required
                                            value={form.name}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div className="form__group">
                                        <label className="form__label" htmlFor="res-email">Email Address</label>
                                        <input
                                            id="res-email"
                                            className="form__input"
                                            type="email"
                                            name="email"
                                            placeholder="jane@email.com"
                                            required
                                            value={form.email}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div className="form__group">
                                        <label className="form__label" htmlFor="res-date">Preferred Date</label>
                                        <input
                                            id="res-date"
                                            className="form__input"
                                            type="date"
                                            name="date"
                                            required
                                            value={form.date}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div className="form__group">
                                        <label className="form__label" htmlFor="res-time">Preferred Time</label>
                                        <select
                                            id="res-time"
                                            className="form__select"
                                            name="time"
                                            required
                                            value={form.time}
                                            onChange={handleChange}
                                        >
                                            <option value="">Select a time</option>
                                            {['07:30', '08:00', '08:30', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'].map(t => (
                                                <option key={t} value={t}>{t}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="form__group">
                                        <label className="form__label" htmlFor="res-guests">Number of Guests</label>
                                        <select
                                            id="res-guests"
                                            className="form__select"
                                            name="guests"
                                            required
                                            value={form.guests}
                                            onChange={handleChange}
                                        >
                                            <option value="">Select</option>
                                            {Array.from({ length: 12 }, (_, i) => i + 1).map(n => (
                                                <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="form__group full">
                                        <label className="form__label" htmlFor="res-message">Special Requests (Optional)</label>
                                        <textarea
                                            id="res-message"
                                            className="form__textarea"
                                            name="message"
                                            placeholder="Dietary requirements, celebrations, seating preferences..."
                                            value={form.message}
                                            onChange={handleChange}
                                        ></textarea>
                                    </div>
                                </div>
                                <button type="submit" className="btn-primary form__submit">
                                    <i className="fa-solid fa-calendar-check" aria-hidden="true"></i>
                                    Confirm Reservation
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Reservation;
