import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import ScrollTrigger from "gsap/ScrollTrigger";
gsap.registerPlugin(useGSAP, ScrollTrigger);

const img = "/img/archive_img.png";

export function Fame() {
    useGSAP(() => {
        const t1 = gsap.timeline();

        gsap.utils.toArray(".slide-up").forEach((el) => {
            gsap.from(el, {
                y: 35,
                opacity: 0,
                duration: 0.6,
                scrollTrigger: {
                    trigger: el,
                    start: "top 75%",
                },
            });
        });

        gsap.utils.toArray(".textCover").forEach((el) => {
            gsap.from(
                el,
                {
                    scaleX: 0,
                    transformOrigin: "left center",
                    duration: 1,
                    scrollTrigger: {
                        trigger: el,
                        start: "top 75%",
                    },
                },
                "+=1.5",
            );
        });
    });

    return (
        <section className="h-full w-full flex flex-col items-center overflow-hidden">
            <div className="min-h-screen w-full flex flex-col xl:flex-row gap-12 xl:gap-0 items-center relative bg-bg-third text-white p-4 xl:py-12">
                <div className="flex flex-col gap-8 px-6 font-hero text-5xl xl:text-7xl max-w-[70vw] h-full leading-normal">
                    <span className="slide-up">Named Creator of the Month</span>
                    <span className="slide-up">
                        and official Indian partner by CHESS.COM
                    </span>
                    <span className="slide-up">
                        after crossing{" "}
                        <span className="relative inline-block px-4 py-2">
                            <span className="textCover absolute inset-0 bg-amber-500 z-10"></span>
                            <span className="z-20 relative">1M+</span>
                        </span>{" "}
                        on YouTube
                    </span>
                    <span className="slide-up">
                        and nearly{" "}
                        <span className="relative inline-block px-4 py-2">
                            <span className="textCover absolute inset-0 bg-amber-500 z-10"></span>
                            <span className="z-20 relative">2M</span>
                        </span>{" "}
                        on Instagram in under a year.
                    </span>
                </div>

                <div className="xl:absolute xl:right-12 xl:top-24 flex flex-col items-center gap-12 xl:gap-32">
                    <img
                        src={img}
                        alt="Archive Goofy Image"
                        className="max-w-[70vw] xl:max-w-[25vw] h-auto"
                    />

                    <div className="flex flex-col gap-2 text-center text-5xl">
                        <span className="font-italic-sub italic">By</span>
                        <span className="font-body tracking-wider font-bold">
                            CHESS.COM
                        </span>
                    </div>
                </div>
            </div>
        </section>
    );
}
