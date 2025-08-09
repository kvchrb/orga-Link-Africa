import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import LocomotiveScroll from "locomotive-scroll";
import "locomotive-scroll/dist/locomotive-scroll.css";
import "../components/css/scroll.css";

gsap.registerPlugin(ScrollTrigger);

export default function ScrollAnimation() {
    const containerRef = useRef(null);

    useEffect(() => {
        // Init Locomotive Scroll
        const locoScroll = new LocomotiveScroll({
            el: containerRef.current,
            smooth: true,
            multiplier: 1.1,
            class: "is-reveal",
        });

        // Proxy pour ScrollTrigger
        ScrollTrigger.scrollerProxy(containerRef.current, {
            scrollTop(value) {
                return arguments.length
                    ? locoScroll.scrollTo(value, { duration: 0, disableLerp: true })
                    : locoScroll.scroll.instance.scroll.y;
            },
            getBoundingClientRect() {
                return {
                    top: 0,
                    left: 0,
                    width: window.innerWidth,
                    height: window.innerHeight,
                };
            },
            pinType: containerRef.current.style.transform ? "transform" : "fixed",
        });

        // Animation panels
        const images = gsap.utils.toArray(".panel:not(.purple)");
        gsap.set(".panel", { zIndex: (i, target, targets) => targets.length - i });

        images.forEach((image, i) => {
            gsap.timeline({
                scrollTrigger: {
                    trigger: "section.black",
                    scroller: containerRef.current,
                    start: () => "top -" + (window.innerHeight * (i + 0.5)),
                    end: () => "+=" + window.innerHeight,
                    scrub: true,
                },
            }).to(image, { height: 0, ease: "power1.out" });
        });

        // Animation textes
        const texts = gsap.utils.toArray(".panel-text");
        gsap.set(".panel-text", { zIndex: (i, t, a) => a.length - i });

        texts.forEach((text, i) => {
            gsap.timeline({
                scrollTrigger: {
                    trigger: "section.black",
                    scroller: containerRef.current,
                    start: () => "top -" + window.innerHeight * i,
                    end: () => "+=" + window.innerHeight,
                    scrub: true,
                },
            })
                .to(text, { opacity: 1, y: "40%", duration: 0.4, ease: "power1.out" })
                .to(text, { opacity: 0, y: "0%", duration: 0.4 }, 0.6);
        });

        // Pin section principale
        ScrollTrigger.create({
            trigger: "section.black",
            scroller: containerRef.current,
            scrub: true,
            pin: true,
            start: "top top",
            end: () => "+=" + (images.length + 1) * window.innerHeight,
        });

        // Rafraîchir ScrollTrigger après init loco
        ScrollTrigger.addEventListener("refresh", () => locoScroll.update());
        ScrollTrigger.refresh();

        return () => {
            locoScroll.destroy();
            ScrollTrigger.getAll().forEach(trigger => trigger.kill());

        };
    }, []);

    return (
        <div className="scroller" data-scroll-container ref={containerRef}>
            <section className="orange" data-scroll-section>
                <div className="text bg-teal-400">Welcome to Link Africa Consultant</div>
            </section>

            <section className="black" data-scroll-section>
                <div className="text-wrap">
                    <div className="panel-text blue-text">Blue</div>
                    <div className="panel-text red-text">Red</div>
                    <div className="panel-text orange-text">Orange</div>
                    <div className="panel-text purple-text">Purple</div>
                </div>

                <div className="p-wrap">
                    <div className="panel blue"></div>
                    <div className="panel red"></div>
                    <div className="panel orange"></div>
                    <div className="panel purple"></div>
                </div>
            </section>

            <section className="blue" data-scroll-section></section>
        </div>
    );
}
