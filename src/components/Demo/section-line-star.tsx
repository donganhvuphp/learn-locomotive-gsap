"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

export default function SectionLineStar() {
  const lineRef = useRef<HTMLDivElement>(null);
  const starRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(lineRef.current, {
        left: 40,
        width: "50%",
      });
      gsap.set(starRef.current, {
        opacity: 0,
        scale: 0,
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          end: "top 30%",
          scrub: false,
        },
      });

      tl.to(lineRef.current, {
        left: 0,
        width: "100%",
        duration: 0.8,
        ease: "power3.inOut",
      });

      tl.to(
        starRef.current,
        {
          opacity: 1,
          scale: 1,
          duration: 0.5,
          ease: "back.out(2)",
        },
        "-=0.1",
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={sectionRef}
      className="bg-[#EFE9E7] min-h-screen text-black overflow-x-hidden"
    >
      <section className="mx-auto w-full px-4 sm:px-6 sm:max-w-150 md:px-8 md:max-w-180 lg:max-w-240 xl:max-w-310 min-h-screen flex flex-col">
        <div className="mt-20"></div>
        <div className="relative w-full mx-auto">
          <div
            ref={lineRef}
            className="absolute top-0 h-[1px] bg-black left-[40px] w-1/2"
          >
            <div
              ref={starRef}
              className="absolute -top-[20px] right-0 translate-x-1/2 z-10 opacity-0 scale-0"
            >
              <img
                src="/svg/ngoi-sao.svg"
                alt="ngoi-sao"
                className="w-10 h-10"
              />
            </div>
          </div>

          <div className="flex items-center justify-between mt-6 gap-5">
            <div className="w-1/2">
              <img
                src="https://i.pravatar.cc/100"
                className="w-16 h-16 rounded-full"
              />
              <div>
                <h3 className="font-bold text-lg leading-tight">
                  Darrell <br /> Steward
                </h3>
                <p className="text-gray-700 text-sm">Chief Architect</p>
              </div>
            </div>

            <div className="w-[0.5px] h-1/2 bg-black"></div>

            <div className="leading-relaxed w-1/2">
              Spaces Institute for Architecture and Design was founded in
              2009...
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
