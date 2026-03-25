"use client";

import gsap from "gsap";
import Image from "next/image";
import { useLayoutEffect, useRef } from "react";

export default function SectionContentReveal() {
  const textTitleOne = ["Dùng", "Địch", "Đánh", "Địch"];
  const textTitleTwo = ["Đỉnh Cao Của", "Chiến Lược Thâm Nhập"];

  const containerRef = useRef<HTMLDivElement>(null);
  const img1Ref = useRef<HTMLDivElement>(null);
  const img2Ref = useRef<HTMLDivElement>(null);
  const img3Ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // --- Text animation ---
      const titleOneItems =
        containerRef.current?.querySelectorAll(".title-item-one");
      if (titleOneItems?.length) {
        gsap.fromTo(
          titleOneItems,
          { x: (i) => (i % 2 !== 0 ? -100 : 100), opacity: 0 },
          {
            x: (i) => (i % 2 !== 0 ? 100 : -100),
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            stagger: 0.12,
          },
        );
      }

      const titleTwoItems =
        containerRef.current?.querySelectorAll(".title-item-two");
      if (titleTwoItems?.length) {
        gsap.fromTo(
          titleTwoItems,
          { x: -150, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.15,
          },
        );
      }

      // --- Initial state: hide all images ---
      gsap.set([img1Ref.current, img2Ref.current, img3Ref.current], {
        scale: 0,
        opacity: 0,
      });

      // --- Pin bounce after image enters ---
      const pinBounce = (
        target: HTMLDivElement | null,
        finalRotation: number,
      ) => {
        gsap.to(target, {
          rotation: finalRotation + 8,
          duration: 0.1,
          ease: "power2.out",
          onComplete: () => {
            gsap.to(target, {
              rotation: finalRotation,
              duration: 0.4,
              ease: "elastic.out(1, 0.4)",
            });
          },
        });
      };

      gsap.to(img1Ref.current, {
        scale: 1,
        opacity: 1,
        duration: 0.6,
        ease: "back.out(1.7)",
        delay: 0,
        onComplete: () => pinBounce(img1Ref.current, -2),
      });

      gsap.to(img2Ref.current, {
        scale: 1,
        opacity: 1,
        duration: 0.6,
        ease: "back.out(1.7)",
        delay: 0.15,
        onComplete: () => pinBounce(img2Ref.current, 1.5),
      });

      gsap.to(img3Ref.current, {
        scale: 1,
        opacity: 1,
        duration: 0.6,
        ease: "back.out(1.7)",
        delay: 0.3,
        onComplete: () => pinBounce(img3Ref.current, -1),
      });

      // --- Hover animation ---
      const setupHover = (
        ref: React.RefObject<HTMLDivElement | null>,
        baseRotation: number,
      ) => {
        const el = ref.current;
        if (!el) return;

        el.addEventListener("mouseenter", () => {
          gsap.to(el, {
            scale: 1.08,
            rotation: 0,
            zIndex: 50,
            duration: 0.3,
            ease: "power2.out",
          });
        });

        el.addEventListener("mouseleave", () => {
          gsap.to(el, {
            scale: 1,
            rotation: baseRotation,
            zIndex: 1,
            duration: 0.4,
            ease: "elastic.out(1, 0.5)",
          });
        });
      };

      setupHover(img1Ref, -2);
      setupHover(img2Ref, 1.5);
      setupHover(img3Ref, -1);
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const PhotoCard = ({
    imgRef,
    src,
    alt,
    className,
  }: {
    imgRef: React.RefObject<HTMLDivElement | null>;
    src: string;
    alt: string;
    className?: string;
  }) => (
    <div
      ref={imgRef}
      className={`relative cursor-pointer overflow-visible ${className ?? ""}`}
      style={{ transformOrigin: "top center" }}
    >
      <div className="absolute -top-[18px] left-[20px] w-[40px] h-[60px] z-10">
        <Image
          src="/images/ghim.png"
          alt="ghim"
          fill
          sizes="40px"
          className="object-contain"
          loading="eager"
        />
      </div>
      <div className="w-full h-full border-4 border-white shadow-[0_8px_30px_rgba(0,0,0,0.5)]">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 768px) 380px, 50vw"
          className="object-cover"
          loading="eager"
        />
      </div>
    </div>
  );

  return (
    <div className="bg-[#EFE9E7] min-h-screen text-black overflow-x-hidden">
      <section className="mx-auto w-full px-4 sm:px-6 sm:max-w-150 md:px-8 md:max-w-180 lg:max-w-240 xl:max-w-310 min-h-screen flex flex-col">
        <div className="min-h-[200px]"></div>

        {/* ── MOBILE ── */}
        <div className="flex flex-col gap-12 md:hidden">
          <div ref={containerRef} className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              {textTitleOne.map((text, i) => (
                <p
                  key={i}
                  className="title-item-one uppercase text-6xl font-bold leading-tight"
                >
                  {text}
                </p>
              ))}
            </div>
            <div className="flex flex-col gap-2 mt-4">
              {textTitleTwo.map((text, i) => (
                <p
                  key={i}
                  className="title-item-two uppercase text-3xl font-bold"
                >
                  {text}
                </p>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-16 items-center pb-12">
            <PhotoCard
              imgRef={img1Ref}
              src="/images/cm-12-1.png"
              alt="cm-12-1"
              className="w-full max-w-[380px] h-[240px]"
            />
            <PhotoCard
              imgRef={img2Ref}
              src="/images/cm-12-2.jpg"
              alt="cm-12-2"
              className="w-full max-w-[380px] h-[240px]"
            />
            <PhotoCard
              imgRef={img3Ref}
              src="/images/cm-12-3.jpg"
              alt="cm-12-3"
              className="w-full max-w-[380px] h-[240px]"
            />
          </div>
        </div>

        {/* ── DESKTOP ── */}
        <div className="relative hidden md:flex flex-row h-[500px]">
          <div ref={containerRef}>
            <div className="absolute z-1 left-[100px] flex flex-col gap-3.5">
              {textTitleOne.map((text, i) => (
                <p
                  key={i}
                  className="title-item-one uppercase text-7xl font-bold"
                >
                  {text}
                </p>
              ))}
            </div>
            <div className="absolute z-2 bottom-0 flex flex-col gap-3.5">
              {textTitleTwo.map((text, i) => (
                <p
                  key={i}
                  className="title-item-two uppercase text-5xl font-bold"
                >
                  {text}
                </p>
              ))}
            </div>
          </div>

          <div className="relative w-full h-full">
            <div className="absolute top-[-50px] left-[35%] overflow-visible">
              <PhotoCard
                imgRef={img1Ref}
                src="/images/cm-12-1.png"
                alt="cm-12-1"
                className="w-[450px] h-[300px]"
              />
            </div>

            <div className="absolute top-[-20px] left-[70%] overflow-visible">
              <PhotoCard
                imgRef={img2Ref}
                src="/images/cm-12-2.jpg"
                alt="cm-12-2"
                className="w-[450px] h-[300px]"
              />
            </div>

            <div className="absolute top-[200px] left-[55%] overflow-visible">
              <PhotoCard
                imgRef={img3Ref}
                src="/images/cm-12-3.jpg"
                alt="cm-12-3"
                className="w-[450px] h-[300px]"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
