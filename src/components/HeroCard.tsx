import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { collections } from "../lib/collections";
import { TopNav } from "./TopNav";
import { HeroText } from "./HeroText";

export function HeroCard() {
  const [activeIndex, setActiveIndex] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);
  const imageContainerRef = useRef<HTMLDivElement>(null);
  const imageRefs = useRef<(HTMLImageElement | null)[]>([]);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const autoRotateTimer = useRef<number | null>(null);

  const activeCollection = collections[activeIndex];

  // INTRO ANIMATION
  useEffect(() => {
    if (!cardRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      timelineRef.current = tl;

      // Card intro
      tl.fromTo(
        cardRef.current,
        { scale: 0.96, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.1, ease: "power3.out" },
      )
        // Nav items stagger
        .fromTo(
          ".nav-item",
          { y: 12, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.06,
            ease: "power2.out",
          },
          "-=0.7",
        )
        // Display name reveal
        .fromTo(
          ".name-element",
          { clipPath: "inset(100% 0 0 0)" },
          { clipPath: "inset(0% 0 0 0)", duration: 0.9, ease: "expo.out" },
          "-=0.6",
        )
        // Product cards
        .fromTo(
          ".product-card",
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.08,
            ease: "power2.out",
          },
          "-=0.8",
        );
    }, cardRef);

    return () => ctx.revert();
  }, []);

  // AUTO-ROTATE
  useEffect(() => {
    const startTimer = () => {
      autoRotateTimer.current = window.setTimeout(() => {
        handleSlideChange((activeIndex + 1) % collections.length);
      }, 8000); // 8s
    };

    startTimer();

    return () => {
      if (autoRotateTimer.current) {
        clearTimeout(autoRotateTimer.current);
      }
    };
  }, [activeIndex]);

  const handleSlideChange = (newIndex: number) => {
    if (newIndex === activeIndex) return;

    const outgoingImg = imageRefs.current[activeIndex];
    const incomingImg = imageRefs.current[newIndex];

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    // Reset incoming image
    gsap.set(incomingImg, {
      opacity: 0,
      scale: prefersReducedMotion ? 1 : 1.08,
      x: 0,
      y: 0,
      skewX: 0,
      filter: "none",
      zIndex: 2,
    });
    gsap.set(outgoingImg, { zIndex: 1, filter: "none", x: 0, y: 0, skewX: 0 });

    const tl = gsap.timeline({
      onComplete: () => {
        setActiveIndex(newIndex);
        gsap.set([incomingImg, outgoingImg], {
          clearProps: "filter,x,y,skewX",
        });
      },
    });

    if (prefersReducedMotion) {
      tl.to(outgoingImg, { opacity: 0, duration: 0.7 }).to(
        incomingImg,
        { opacity: 1, duration: 0.7 },
        "<",
      );
    } else {
      tl.to(outgoingImg, {
        duration: 0.35,
        keyframes: [
          {
            x: -10,
            y: 5,
            skewX: 2,
            filter: "contrast(1.5) brightness(1.2)",
            duration: 0.05,
          },
          {
            x: 15,
            y: -5,
            skewX: -2,
            filter: "contrast(1.8) blur(1px) hue-rotate(90deg)",
            opacity: 0.7,
            duration: 0.05,
          },
          {
            x: -5,
            y: 5,
            skewX: 3,
            filter: "contrast(2) brightness(0.8)",
            opacity: 0.4,
            duration: 0.05,
          },
          { x: 0, y: 0, skewX: 0, filter: "none", opacity: 0, duration: 0.2 },
        ],
        ease: "none",
      }).to(
        incomingImg,
        {
          duration: 0.35,
          keyframes: [
            {
              opacity: 0.3,
              x: 20,
              y: -10,
              skewX: -4,
              scale: 1.05,
              filter: "contrast(2) hue-rotate(-90deg)",
              duration: 0.05,
            },
            {
              opacity: 0.7,
              x: -15,
              y: 5,
              skewX: 4,
              filter: "contrast(1.5) blur(2px)",
              duration: 0.05,
            },
            {
              opacity: 0.9,
              x: 10,
              y: 0,
              skewX: -2,
              filter: "contrast(1.2) brightness(1.2)",
              duration: 0.05,
            },
            {
              opacity: 1,
              x: 0,
              y: 0,
              skewX: 0,
              scale: 1,
              filter: "none",
              duration: 0.2,
            },
          ],
          ease: "none",
        },
        "-=0.25",
      );
    }

    // Hero text animation relies on the HeroText component's internal useEffect reacting to the updated string
    // We update state halfway through the image transition to trigger it seamlessly
    setTimeout(() => {
      if (autoRotateTimer.current) clearTimeout(autoRotateTimer.current);
      // Wait for React state to tick over
    }, 350);
  };

  return (
    <div className="w-full min-h-screen flex items-center justify-center py-6 sm:py-12 bg-brand-red select-none">
      <div
        ref={cardRef}
        className="w-[92vw] max-w-[1440px] h-[86vh] min-h-[600px] bg-card-paper rounded-[18px] overflow-hidden shadow-[0_40px_80px_-20px_rgba(0,0,0,0.45)] flex flex-col relative opacity-0"
      >
        <TopNav />

        {/* MAIN GRID - Full height minus nav */}
        <div className="flex-1 flex flex-col lg:grid lg:grid-cols-12 relative w-full h-[calc(100%-4rem)]">
          {/* L1. LEFT RAIL (cols 1-5) */}
          <div className="order-2 lg:order-1 lg:col-span-5 lg:h-full flex flex-col justify-end lg:justify-between px-6 sm:px-8 pb-32 lg:pb-32 pt-4 lg:pt-8 z-10 flex-shrink-0">
            <div className="mt-auto pointer-events-none lg:pointer-events-auto z-10 relative">
              <HeroText
                title={activeCollection.name}
                description={activeCollection.description}
                ctaText={activeCollection.ctaText}
              />

              {/* Pagination */}
              <div className="flex items-center gap-3 mt-4 lg:mt-12 pointer-events-auto">
                {collections.map((col, idx) => (
                  <button
                    key={col.id}
                    onClick={() => handleSlideChange(idx)}
                    className="group relative flex items-center justify-center p-2 -m-2"
                    aria-label={`Go to ${col.name} slide`}
                  >
                    <div
                      className={`w-2.5 h-2.5 rounded-full transition-colors duration-500 ${
                        idx === activeIndex
                          ? "bg-accent-red"
                          : "bg-ink/20 group-hover:bg-ink/40"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT IMAGE FULL SCREEN OVERLAY */}
          <div
            ref={imageContainerRef}
            className="absolute inset-0 lg:left-[35%] z-0 pointer-events-none overflow-hidden"
          >
            {collections.map((col, idx) => (
              <img
                key={col.id}
                ref={(el) => (imageRefs.current[idx] = el)}
                src={col.image}
                alt={col.name}
                className={`absolute inset-0 w-full h-full object-cover object-top lg:object-[center_15%] scale-[1.05] lg:scale-[1.12] transform origin-top lg:origin-[center_15%] ${
                  idx === activeIndex ? "opacity-100 z-10" : "opacity-0 z-0"
                }`}
                style={{
                  willChange: "transform, opacity",
                }}
                crossOrigin="anonymous"
              />
            ))}
          </div>


        </div>
      </div>
    </div>
  );
}
