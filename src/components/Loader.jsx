import { useEffect, useRef } from 'react';

const Loader = ({ onComplete }) => {
    const loaderRef = useRef(null);
    const logoRef = useRef(null);
    const barRef = useRef(null);
    const taglineRef = useRef(null);

    useEffect(() => {
        const gsap = window.gsap;
        if (!gsap) {
            onComplete();
            return;
        }

        const tl = gsap.timeline({
            onComplete: () => {
                gsap.to(loaderRef.current, {
                    yPercent: -100,
                    duration: 0.8,
                    ease: 'power3.inOut',
                    onComplete,
                });
            },
        });

        tl.to(logoRef.current, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', y: 20 })
            .to(taglineRef.current, { opacity: 1, duration: 0.4 }, '-=0.2')
            .to(barRef.current, { width: '100%', duration: 1.2, ease: 'power2.inOut' }, '-=0.3')
            .to([logoRef.current, taglineRef.current], { opacity: 0, duration: 0.3 }, '+=0.1');
    }, [onComplete]);

    return (
        <div className="loader" ref={loaderRef}>
            <div className="loader__logo" ref={logoRef}>Velvet Brew</div>
            <div className="loader__bar-wrap">
                <div className="loader__bar" ref={barRef}></div>
            </div>
            <div className="loader__tagline" ref={taglineRef}>— Crafted with Passion —</div>
        </div>
    );
};

export default Loader;
