import { useEffect, useRef, useState } from 'react';

const menuItems = [
    {
        id: 1,
        category: 'Espresso',
        name: 'Flat White',
        img: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=600&q=80&auto=format',
        icon: '☕',
        desc: 'Velvety microfoam over a double ristretto. The perfect balance of bold and silky.',
        price: '£4.50',
    },
    {
        id: 2,
        category: 'Espresso',
        name: 'Cortado',
        img: 'https://images.unsplash.com/photo-1534778101976-62847782c213?w=600&q=80&auto=format',
        icon: '🍫',
        desc: 'Equal parts espresso and warm milk. Pure, unapologetic coffee intensity.',
        price: '£4.00',
    },
    {
        id: 3,
        category: 'Espresso',
        name: 'Oat Latte',
        img: 'https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?w=600&q=80&auto=format',
        icon: '🌾',
        desc: 'Creamy oat milk steamed to perfection with our signature espresso blend.',
        price: '£5.00',
    },
    {
        id: 4,
        category: 'Filter',
        name: 'Pour Over',
        img: 'https://images.unsplash.com/photo-1521302080334-4bebac2763a6?w=600&q=80&auto=format',
        icon: '🫖',
        desc: 'Ethiopian Yirgacheffe, slow-dripped for clarity and floral brightness.',
        price: '£5.50',
    },
    {
        id: 5,
        category: 'Filter',
        name: 'Chemex Brew',
        img: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80&auto=format',
        icon: '⚗️',
        desc: 'Colombian Huila, 6-cup Chemex for a clean, tea-like finish. Serves two.',
        price: '£9.00',
    },
    {
        id: 6,
        category: 'Cold',
        name: 'Cold Brew',
        img: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&q=80&auto=format',
        icon: '🧊',
        desc: '18-hour cold-steeped Guatemalan blend. Naturally sweet, zero bitterness.',
        price: '£5.50',
    },
    {
        id: 7,
        category: 'Cold',
        name: 'Iced Matcha Latte',
        img: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&q=80&auto=format',
        icon: '🍵',
        desc: 'Ceremonial grade matcha, oat milk, a touch of honey. Earthy and grounding.',
        price: '£5.50',
    },
    {
        id: 8,
        category: 'Cold',
        name: 'Nitro Espresso',
        img: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=600&q=80&auto=format',
        icon: '💨',
        desc: 'Nitrogen-charged cold brew. Cascading, creamy, and utterly silky on the palate.',
        price: '£6.00',
    },
    {
        id: 9,
        category: 'Pastries',
        name: 'Almond Croissant',
        img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&q=80&auto=format',
        icon: '🥐',
        desc: 'Twice-baked butter croissant, filled with almond frangipane, dusted with powdered sugar.',
        price: '£3.80',
    },
    {
        id: 10,
        category: 'Pastries',
        name: 'Dark Chocolate Tart',
        img: 'https://images.unsplash.com/photo-1515037893149-de7f840978e2?w=600&q=80&auto=format',
        icon: '🍫',
        desc: '70% Valrhona dark chocolate ganache in a buttery shortcrust shell. Intensely rich.',
        price: '£4.50',
    },
];

const categories = ['All', 'Espresso', 'Filter', 'Cold', 'Pastries'];

const MenuCard = ({ item }) => {
    const cardRef = useRef(null);
    const innerRef = useRef(null);
    const flipped = useRef(false);

    const handleMouseEnter = () => {
        const gsap = window.gsap;
        if (!gsap || !innerRef.current) return;
        if (window.innerWidth < 768) return;
        flipped.current = true;
        gsap.to(innerRef.current, { rotateY: 180, duration: 0.6, ease: 'power3.inOut' });
    };

    const handleMouseLeave = () => {
        const gsap = window.gsap;
        if (!gsap || !innerRef.current) return;
        if (window.innerWidth < 768) return;
        flipped.current = false;
        gsap.to(innerRef.current, { rotateY: 0, duration: 0.5, ease: 'power3.inOut' });
    };

    return (
        <div
            className="menu-card"
            ref={cardRef}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            tabIndex={0}
            aria-label={`${item.name} - ${item.price}`}
            onFocus={handleMouseEnter}
            onBlur={handleMouseLeave}
        >
            <div className="menu-card__inner" ref={innerRef}>
                {/* Front */}
                <div className="menu-card__front">
                    <img
                        className="menu-card__front-img"
                        src={item.img}
                        alt={item.name}
                        loading="lazy"
                    />
                    <div className="menu-card__front-content">
                        <div className="menu-card__category">{item.category}</div>
                        <div className="menu-card__name">{item.name}</div>
                        <div className="menu-card__hint">
                            <i className="fa-solid fa-rotate" aria-hidden="true"></i>
                            <span>Hover to see more</span>
                        </div>
                    </div>
                </div>
                {/* Back */}
                <div className="menu-card__back">
                    <div className="menu-card__back-icon">{item.icon}</div>
                    <div className="menu-card__back-name">{item.name}</div>
                    <p className="menu-card__back-desc">{item.desc}</p>
                    <div className="menu-card__back-price">{item.price}</div>
                    <button className="menu-card__back-cta">Add to Order</button>
                </div>
            </div>
        </div>
    );
};

const Menu = () => {
    const [activeCategory, setActiveCategory] = useState('All');
    const sectionRef = useRef(null);

    const filtered = activeCategory === 'All'
        ? menuItems
        : menuItems.filter((i) => i.category === activeCategory);

    useEffect(() => {
        const gsap = window.gsap;
        const ScrollTrigger = window.ScrollTrigger;
        if (!gsap || !ScrollTrigger) return;

        const mm = gsap.matchMedia();
        mm.add('(prefers-reduced-motion: no-preference)', () => {
            const ctx = gsap.context(() => {
                gsap.from('.menu .section-tag, .menu .section-title', {
                    y: 40,
                    opacity: 0,
                    duration: 0.8,
                    stagger: 0.15,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 75%',
                    },
                });
            }, sectionRef);
            return () => ctx.revert();
        });

        return () => mm.revert();
    }, []);

    useEffect(() => {
        const gsap = window.gsap;
        if (!gsap) return;

        const mm = gsap.matchMedia();
        mm.add('(prefers-reduced-motion: no-preference)', () => {
            gsap.from('.menu-card', {
                y: 40,
                opacity: 0,
                duration: 0.6,
                stagger: 0.08,
                ease: 'power2.out',
            });
        });

        return () => mm.revert();
    }, [activeCategory]);

    return (
        <section className="menu" id="menu" ref={sectionRef}>
            <div className="container">
                <div className="menu__header">
                    <span className="section-tag">Our Menu</span>
                    <h2 className="section-title">Crafted to Perfection</h2>
                </div>

                <div className="menu__tabs" role="tablist" aria-label="Menu categories">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            className={`menu__tab${activeCategory === cat ? ' active' : ''}`}
                            onClick={() => setActiveCategory(cat)}
                            role="tab"
                            aria-selected={activeCategory === cat}
                            aria-label={`Filter by ${cat}`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                <div className="menu__grid">
                    {filtered.map((item) => (
                        <MenuCard key={item.id} item={item} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Menu;
