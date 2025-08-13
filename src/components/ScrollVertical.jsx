import Lenis from 'lenis';
import { useEffect } from 'react';
import { gsap } from "gsap";
import './css/style.css';
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function ScrollVertical() {
    useEffect(() => {
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        });

        function raf(time) {
            lenis.raf(time);
            ScrollTrigger.update();
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);

        const section = document.getElementById("vertical");
        const colLeft = document.querySelector(".col_left");
        const colRight = document.querySelector(".col_right");

        if (!section || !colLeft || !colRight) return;

        const rightHeight = colRight.offsetHeight;
        const leftHeight = colLeft.offsetHeight;
        const scrollDistance = rightHeight - leftHeight;

        const timeline = gsap.timeline({ paused: true });

        timeline.to(colLeft, {
            y: scrollDistance,
            ease: "none",
            duration: 1,
        });

        ScrollTrigger.create({
            animation: timeline,
            trigger: section,
            start: "top top",
            end: () => `+=${scrollDistance}`,
            scrub: true,
        });
    }, []);

    return (
        <div className="scrv">
            <section id="vertical">
                <div className="container">
                    <div className="vertical__content">
                        <div className="col col_left">
                            <h2 className="vertical__heading"><span>About</span><span>Smooth</span><span>Scroll</span></h2>
                        </div>
                        <div className="col col_right">
                            {[...Array(4)].map((_, i) => (
                                <div className="vertical__item" key={i}>
                                    <h3>Smooth Scroll Lenis</h3>
                                    <p>Lenis is an open-source library built to standardize scroll experiences and sauce up websites with butter-smooth navigation, all while using the platform and keeping it accessible.</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}