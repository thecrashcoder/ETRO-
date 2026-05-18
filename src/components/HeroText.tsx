import { useEffect, useRef } from "react";
import gsap from "gsap";

interface HeroTextProps {
  title: string;
  description: string;
  ctaText: string;
}

export function HeroText({ title, description, ctaText }: HeroTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      // Create timeline for smooth entry
      gsap.fromTo(
        ".hero-text-element",
        { y: 30, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "power2.out",
        },
      );
    }, containerRef);

    return () => ctx.revert();
  }, [title]);

  return (
    <div
      ref={containerRef}
      className="pb-4 relative space-y-4 lg:space-y-6 max-w-md"
    >
      <h1 className="hero-text-element text-4xl lg:text-6xl font-ui font-semibold tracking-tight text-ink leading-tight">
        {title}
      </h1>
      <p className="hero-text-element text-lg text-ink/70 max-w-[80%] leading-relaxed">
        {description}
      </p>
      <div className="hero-text-element pt-2">
        <button className="bg-ink text-white px-8 py-3.5 rounded-full font-medium tracking-wide text-sm hover:bg-opacity-90 transition-all active:scale-95 uppercase">
          {ctaText}
        </button>
      </div>
    </div>
  );
}
