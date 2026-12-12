import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useRef } from "react";
gsap.registerPlugin(useGSAP, ScrollTrigger);

const img1 = "/img/about_01.png";
const img2 = "/img/about_02.png";
const img3 = "/img/about_03.png";
const img4 = "/img/about_04.png";
const img5 = "/img/about_05.png";

export function About() {
    const cont = useRef(null);
    const scrollSection = useRef(null);
    const scrollCont = useRef(null);

    useGSAP(
        () => {
            gsap.to("#coverText", {
                scaleX: 0,
                transformOrigin: "left center",
                duration: 1,
                ease: "power2.inOut",
                scrollTrigger: {
                    trigger: cont.current,
                    start: "top 70%",
                },
            });

            const mm = gsap.matchMedia();
            mm.add("(min-width: 1280px)", () => {
                gsap.set(".slide-left", { opacity: 1 });
                gsap.set(".slide-left", { opacity: 1 });

                const track = scrollSection.current;
                const wrapper = scrollCont.current;

                const distance = () => track.scrollWidth - wrapper.clientWidth;

                const horizontalAni = gsap.to(track, {
                    x: () => -distance(),
                    ease: "none",
                    scrollTrigger: {
                        trigger: wrapper,
                        start: "top top",
                        end: () => `+=${distance()}`,
                        scrub: 0.8,
                        pin: true,
                        pinSpacing: true,
                        invalidateOnRefresh: true,
                    },
                });

                gsap.utils.toArray(".slide-left").forEach((el) => {
                    gsap.from(el, {
                        y: -30,
                        opacity: 0,
                        duration: 0.7,
                        ease: "power3.inOut",
                        scrollTrigger: {
                            trigger: el,
                            containerAnimation: horizontalAni,
                            start: "top 90%",
                        },
                    });
                });

                gsap.utils.toArray(".slide-right").forEach((el) => {
                    gsap.from(el, {
                        y: 30,
                        opacity: 0,
                        duration: 0.7,
                        ease: "power3.inOut",
                        scrollTrigger: {
                            trigger: el,
                            containerAnimation: horizontalAni,
                            start: "top 90%",
                        },
                    });
                });
            });

            mm.add("(max-width: 1279px)", () => {
                gsap.set(".slide-left", { opacity: 1 });
                gsap.set(".slide-right", { opacity: 1 });

                gsap.utils.toArray(".slide-left").forEach((el) => {
                    gsap.from(el, {
                        x: -30,
                        opacity: 0,
                        duration: 0.6,
                        ease: "power2.inOut",
                        scrollTrigger: {
                            trigger: el,
                            start: "top 70%",
                        },
                    });
                });

                gsap.utils.toArray(".slide-right").forEach((el) => {
                    gsap.from(el, {
                        x: 30,
                        opacity: 0,
                        duration: 0.6,
                        ease: "power2.inOut",
                        scrollTrigger: {
                            trigger: el,
                            start: "top 70%",
                        },
                    });
                });
            });
        },
        { scope: cont },
    );

    return (
        <section
            ref={cont}
            className="min-h-screen w-full flex flex-col gap-4 pt-22 items-center relative bg-hero-bg-second"
        >
            <div className="text-3xl md:text-5xl text-center">
                <span className="font-sub">THE NAME'S</span>
            </div>
            <div className="text-3xl md:text-5xl relative inline-block">
                <span
                    id="heroText"
                    className="font-body font-bold relative z-10 hover:text-amber-200 cursor-default transition-all duration-300"
                >
                    SUTHERSHUN.
                </span>
                <div
                    id="coverText"
                    className="absolute inset-0 bg-amber-300 z-20"
                ></div>
            </div>
            <h1 className="font-sub">NOT YOUR AVERAGE CHESS GUY.</h1>

            {/* SCROLL HORIZONTALLY */}

            <div
                id="scrollCont"
                ref={scrollCont}
                className="relative w-full overflow-hidden xl:h-screen"
            >
                <h1 className="font-body font-black text-3xl py-24 text-center">
                    THE GOOFYVERSE
                </h1>

                <div
                    id="scrollSection"
                    ref={scrollSection}
                    className="flex flex-col xl:flex-row gap-24 items-center relative h-full xl:h-[60%] w-full xl:w-max py-22 xl:py-2 xl:px-[15vw] text-white text-md xl:text-lg"
                >
                    <div className="slide-left xl:self-center flex flex-col items-center text-center max-w-62 shrink-0">
                        <h1 className="font-body">2025</h1>
                        <h1 className="font-sub">
                            IT STARTED WITH A CHESSBOARD.
                        </h1>
                    </div>

                    <div className="slide-right xl:self-start flex flex-col items-center text-center gap-2 max-w-62 shrink-0">
                        <img
                            src={img1}
                            alt="about image 1"
                            className="object-cover object-center max-w-62 h-auto"
                        />
                    </div>

                    <div className="slide-left flex flex-col xl:self-center font-sub max-w-62 shrink-0">
                        <span className="font-body font-bold">
                            01 / The Opening
                        </span>
                        Every legend starts with a move.
                        <span className="font-sub-sp">October 2025.</span>A
                        chessboard, a camera and an idea.
                    </div>

                    <div className="slide-right xl:self-end flex items-center max-w-62 shrink-0">
                        <img
                            src={img2}
                            alt="about image 2"
                            className="object-cover object-center max-w-62 h-auto"
                        />
                    </div>

                    <div className="slide-left flex flex-col xl:self-center font-sub max-w-62 shrink-0">
                        <span className="font-body font-bold">
                            02 / The Gambit
                        </span>
                        Loser dances. Chess challenges became something nobody
                        expected.
                    </div>

                    <div className="slide-right xl:self-start flex items-center max-w-62 shrink-0">
                        <img
                            src={img3}
                            alt="about image 3"
                            className="object-cover object-center max-w-62 h-auto"
                        />
                    </div>

                    <div className="slide-left flex flex-col xl:self-center font-sub max-w-62 shrink-0">
                        <span className="font-body font-bold">
                            03 / The Middlegame
                        </span>
                        From strangers to legends. From street chess to facing
                        Vishy Anand and Gukesh.
                    </div>

                    <div className="slide-right xl:self-end flex items-center max-w-62 shrink-0">
                        <img
                            src={img4}
                            alt="about image 4"
                            className="object-cover object-center max-w-62 h-auto"
                        />
                    </div>

                    <div className="slide-left flex flex-col xl:self-center font-sub max-w-62 shrink-0">
                        <span className="font-body font-bold">
                            04 / The Takeover
                        </span>
                        This is just the opening. More games. More places. More
                        chaos.
                    </div>

                    <div className="slide-right xl:self-start flex items-center max-w-62 shrink-0">
                        <img
                            src={img5}
                            alt="about image 5"
                            className="object-cover object-center max-w-62 h-auto"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
