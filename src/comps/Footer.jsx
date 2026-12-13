import gsap from "gsap";

import { useGSAP } from "@gsap/react";

import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const img = "/img/footer.png";

export function Footer() {
    return (
        <section className="h-screen w-full flex flex-col relative items-center bg-bg-third border-[12px] border-hero-bg-second overflow-hidden text-white">
            <h1 className="font-hero text-5xl xl:text-9xl tracking-widest z-10 mt-[35vh] xl:mt-28">
                GOOFYGENCHESS
            </h1>

            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full z-20 flex items-center justify-center">
                <img
                    src={img}
                    alt="Footer Image"
                    className="h-[65vh] md:h-[75vh] w-auto object-cover object-bottom"
                />
            </div>

            <div className="tracking-wide self-end mt-auto p-8 flex flex-col gap-4 text-center items-center z-30">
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
        </section>
    );
}
