import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import LocomotiveScroll from "locomotive-scroll";
import "locomotive-scroll/dist/locomotive-scroll.css";
import styles from "./css/scroll.module.css"; // CSS Modules

gsap.registerPlugin(ScrollTrigger);

export default function ScrollAnimation() {
    const containerRef = useRef(null);

    useEffect(() => {
        const initScroll = () => {
            const locoScroll = new LocomotiveScroll({
                el: containerRef.current,
                smooth: true,
                multiplier: 1.1,
                class: "is-reveal",
            });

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

            // Panels
            const images = gsap.utils.toArray(`.${styles.panel}:not(.${styles.purple})`);
            gsap.set(`.${styles.panel}`, { zIndex: (i, target, targets) => targets.length - i });

            images.forEach((image, i) => {
                gsap.timeline({
                    scrollTrigger: {
                        trigger: `section.${styles.black}`,
                        scroller: containerRef.current,
                        start: () => "top -" + (window.innerHeight * (i + 0.5)),
                        end: () => "+=" + window.innerHeight,
                        scrub: true,
                    },
                }).to(image, { height: 0, ease: "power1.out" });
            });

            // Texts
            const texts = gsap.utils.toArray(`.${styles.panelText}`);
            gsap.set(`.${styles.panelText}`, { zIndex: (i, t, a) => a.length - i });

            texts.forEach((text, i) => {
                gsap.timeline({
                    scrollTrigger: {
                        trigger: `section.${styles.black}`,
                        scroller: containerRef.current,
                        start: () => "top -" + window.innerHeight * i,
                        end: () => "+=" + window.innerHeight,
                        scrub: true,
                    },
                })
                    .to(text, { opacity: 1, y: "40%", duration: 0.4, ease: "power1.out" })
                    .to(text, { opacity: 0, y: "0%", duration: 0.4 }, 0.6);
            });

            // Pin main section
            ScrollTrigger.create({
                trigger: `section.${styles.black}`,
                scroller: containerRef.current,
                scrub: true,
                pin: true,
                start: "top top",
                end: () => "+=" + (images.length + 1) * window.innerHeight,
            });

            ScrollTrigger.addEventListener("refresh", () => locoScroll.update());
            ScrollTrigger.refresh();

            return () => {
                locoScroll.destroy();
                ScrollTrigger.getAll().forEach(trigger => trigger.kill());
            };
        };

        // Attendre le chargement complet des images
        if (document.readyState === "complete") {
            initScroll();
        } else {
            window.addEventListener("load", initScroll);
            return () => window.removeEventListener("load", initScroll);
        }
    }, []);

    return (
        <div className={styles.scroller} data-scroll-container ref={containerRef}>
            <section className={styles.orange} data-scroll-section>
                <div className={styles.text}>Welcome to Link Africa Consultant</div>
            </section>

            <section className={styles.black} data-scroll-section>
                <div className={styles.textWrap}>
                    <div className={`${styles.panelText} ${styles.blueText}`}>Blue</div>
                    <div className={`${styles.panelText} ${styles.redText}`}>Red</div>
                    <div className={`${styles.panelText} ${styles.orangeText}`}>Orange</div>
                    <div className={`${styles.panelText} ${styles.purpleText}`}>Purple</div>
                </div>

                <div className={styles.pWrap}>
                    <div className={`${styles.panel} ${styles.blue}`}></div>
                    <div className={`${styles.panel} ${styles.red}`}></div>
                    <div className={`${styles.panel} ${styles.orange}`}></div>
                    <div className={`${styles.panel} ${styles.purple}`}></div>
                </div>
            </section>

            <section className={styles.blue} data-scroll-section></section>
        </div>
    );
}
