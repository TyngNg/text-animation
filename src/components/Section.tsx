import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLayoutEffect, useMemo, useRef } from 'react';
import { OverLapText } from './OverLapText';

gsap.registerPlugin(ScrollTrigger);

type TSection = {
  txt: string;
  bg: string;
  index: number;
};

export const Section = ({ txt, bg, index }: TSection) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);

  useLayoutEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(progressRef.current, {
        height: '100%',
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
        },
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
        },
      });

      tl.fromTo(
        textRef.current,
        {
          scale: 1,
          filter: 'blur(0px)',
        },
        {
          scale: 80,
          filter: 'blur(2px)',
          ease: 'expo.in',
          duration: 1,
        },
      ).fromTo(
        containerRef.current,
        {
          opacity: 1,
        },
        {
          opacity: 0,
          ease: 'none',
          duration: 0.15,
        },
        0.85,
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const randomColor = useMemo(() => {
    return `hsl(${(index * 97) % 360} 20% 10%)`;
  }, [index]);

  return (
    <div ref={sectionRef} className="relative h-[300vh]">
      <div
        className="sticky top-0 h-screen overflow-hidden isolate"
        style={{
          backgroundImage: `url(${bg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute left-0 top-0 z-50 h-screen w-[1em] ">
          <span
            ref={progressRef}
            className="absolute inset-0 h-0 w-full"
            style={{ backgroundColor: randomColor }}
          />
        </div>

        <OverLapText
          txt={txt}
          containerRef={containerRef}
          textRef={textRef}
          randomColor={randomColor}
        />
      </div>
    </div>
  );
};
