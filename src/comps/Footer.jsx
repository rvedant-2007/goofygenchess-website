import gsap from "gsap";

import { useGSAP } from "@gsap/react";

import ScrollTrigger from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const img = "/img/footer.png";

export function Footer() {
    const cont = useRef(null);

    useGSAP(
        () => {
            gsap.from(".slide-up-img", {
                y: 40,
                opacity: 0,
                duration: 0.8,
                delay: 0.1,
                scrollTrigger: {
                    trigger: ".slide-up-img",
                    start: "top 80%",
                },
            });

            gsap.from(".slide-up-text", {
                y: 40,
                opacity: 0,
                duration: 0.8,
                delay: 0.5,
                scrollTrigger: {
                    trigger: ".slide-up-text",
                    start: "top 80%",
                },
            });
        },
        { scope: cont },
    );

    return (
        <section
            ref={cont}
            className="h-screen w-full flex flex-col relative items-center bg-bg-third border-[12px] border-hero-bg-second overflow-hidden text-white"
        >
            <h1 className="slide-up-text font-hero text-[2.6rem] xl:text-9xl tracking-wider xl:tracking-widest z-10 mt-[30vh] xl:mt-28">
                GOOFYGENCHESS
            </h1>

            <div className="slide-up-img absolute bottom-0 left-1/2 -translate-x-1/2 w-full z-20 flex items-center justify-center">
                <img
                    src={img}
                    alt="Footer Image"
                    className="h-[65vh] md:h-[75vh] w-auto object-cover object-bottom"
                />
            </div>

            <div className="w-full mt-auto p-6 sm:p-8 flex items-end justify-between gap-4 z-30">
                <p className="font-body text-xs sm:text-sm text-white/80 tracking-wide">
                    Blundered together by{" "}
                    <a
                        href="https://vethanthavel.vercel.app"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-hero text-sm sm:text-base tracking-wider text-hero-font hover:text-amber-400 underline decoration-hero-font/50 underline-offset-4 transition-colors duration-300"
                    >
                        Ved
                    </a>
                </p>

                <div className="tracking-wide flex flex-col gap-4 text-center items-center">
                    <h1 className="text-xl font-body font-light">FOLLOW ON</h1>
                    <div className="flex flex-col gap-2 font-hero tracking-wide">
                        <a
                            className="text-base cursor-pointer hover:text-amber-400 transition-colors duration-300"
                            href="https://www.youtube.com/@goofygen_chess"
                            target="blank"
                        >
                            YOUTUBE
                        </a>
                        <a
                            className="text-base cursor-pointer hover:text-amber-400 transition-colors duration-300"
                            href="https://www.instagram.com/goofygenchess?lqvp=ZDNlZDc0MzIxNw=="
                            target="blank"
                        >
                            INSTAGRAM
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
