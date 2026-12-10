import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useRef } from "react";
gsap.registerPlugin(useGSAP, ScrollTrigger);

const bg = "/img/bg.png";
const Hero1 = "/img/goofy_hero.png";
const Hero2 = "/img/goofy_hero_2.png";

export function Hero() {
    const mainCont = useRef(null);
    const heroCont = useRef(null);
    const scroll1 = useRef(null);
    const image2 = useRef(null);

    useGSAP(
        () => {
            const mm = gsap.matchMedia();
            mm.add(
                {
                    isMobile: "(max-width: 767px)",
                    isDesktop: "(min-width: 768px)",
                },
                (context) => {
                    const { isMobile } = context.conditions;

                    const inset = isMobile
                        ? "inset(30% 15% 30% 15%)"
                        : "inset(20% 30% 20% 30%)";
                    const y = isMobile ? 450 : 100;

                    const t1 = gsap.timeline({
                        scrollTrigger: {
                            trigger: mainCont.current,
                            start: "top top",
                            end: "+=200%",
                            scrub: 0.8,
                            pin: true,
                            invalidateOnRefresh: true,
                        },
                    });

                    gsap.set(scroll1.current, {
                        clipPath: "inset(0% 0% 0% 0%)",
                    });
                    gsap.set(image2.current, {
                        clipPath: inset,
                        opacity: 0,
                    });

                    t1.to(heroCont.current, {
                        yPercent: -0.5,
                        ease: "none",
                    });

                    t1.to(scroll1.current, {
                        clipPath: inset,
                        ease: "power1.out",
                    });

                    t1.from(
                        "#text1",
                        {
                            yPercent: -y,
                            ease: "power3.out",
                        },
                        "-=0.3",
                    );

                    t1.from(
                        "#text2",
                        {
                            yPercent: y,
                            ease: "power3.out",
                        },
                        "-=0.6",
                    );

                    t1.to(
                        image2.current,
                        {
                            opacity: 1,
                            duration: 0.4,
                            ease: "power1.out",
                        },
                        "-=0.5",
                    );
                },
            );

            return () => mm.revert();
        },
        { scope: mainCont },
    );

    return (
        <section
            ref={mainCont}
            className="h-screen w-full flex flex-col items-center overflow-hidden p-4 relative"
        >
            {/* LAYER-1 */}

            <div
                ref={scroll1}
                style={{ backgroundImage: `url(${bg})` }}
                className="absolute inset-0 min-h-screen w-full flex flex-col items-center justify-center z-30"
            >
                <div ref={heroCont} className="absolute inset-0">
                    <h1 className="absolute inset-x-0 top-50 mx-auto text-center font-hero text-white text-5xl md:text-9xl">
                        GOOFY GEN CHESS
                    </h1>

                    <img
                        src={Hero1}
                        alt="goofygenchess hero image 1"
                        className="absolute top-80 md:top-65 inset-x-0 mx-auto md:max-h-300 w-auto scale-150 md:scale-100"
                    />
                </div>
            </div>

            {/* LAYER-2 */}

            <div className="absolute inset-0 min-h-screen w-full flex items-center justify-center bg-hero-bg-second z-20">
                <div className="font-hero text-hero-font-secondary text-5xl sm:text-9xl flex flex-col items-center justify-center relative h-full w-full">
                    <span id="text1" className="absolute top-[22%] sm:top-2">
                        SUTHERSHUN
                    </span>
                    <span
                        id="text2"
                        className="absolute bottom-[22%] sm:bottom-2"
                    >
                        ASOKAN
                    </span>
                </div>
            </div>

            {/* LAYER-3 IMAGE */}

            <div
                ref={image2}
                className="absolute inset-0 z-40 flex items-center justify-center"
            >
                <img
                    src={Hero2}
                    alt=""
                    className="object-cover object-center w-[70%] h-[40%] md:h-[60%] md:w-[40%]"
                />
            </div>
        </section>
    );
}
