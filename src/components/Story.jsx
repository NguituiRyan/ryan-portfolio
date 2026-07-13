import gsap from "gsap";
import { useRef } from "react";

import Button from "./Button";
import AnimatedTitle from "./AnimatedTitle";

const FloatingImage = () => {
  const frameRef = useRef(null);

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const element = frameRef.current;

    if (!element) return;

    const rect = element.getBoundingClientRect();
    const xPos = clientX - rect.left;
    const yPos = clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((yPos - centerY) / centerY) * -10;
    const rotateY = ((xPos - centerX) / centerX) * 10;

    gsap.to(element, {
      duration: 0.3,
      rotateX,
      rotateY,
      transformPerspective: 500,
      ease: "power1.inOut",
    });
  };

  const handleMouseLeave = () => {
    const element = frameRef.current;

    if (element) {
      gsap.to(element, {
        duration: 0.3,
        rotateX: 0,
        rotateY: 0,
        ease: "power1.inOut",
      });
    }
  };

  return (
    <div id="story" className="min-h-dvh w-screen bg-black text-blue-50">
      <div className="flex size-full flex-col items-center py-10 pb-24">
        <p className="font-general text-sm uppercase md:text-[10px]">
          the journey so far
        </p>

        <div className="relative size-full">
          <AnimatedTitle
            title="from fl<b>o</b>od alerts <br /> to smart f<b>a</b>rms"
            containerClass="mt-5 pointer-events-none mix-blend-difference relative z-10"
          />

          <div className="story-img-container">
            <div className="story-img-mask">
              <div className="story-img-content">
                <img
                  ref={frameRef}
                  onMouseMove={handleMouseMove}
                  onMouseLeave={handleMouseLeave}
                  onMouseUp={handleMouseLeave}
                  onMouseEnter={handleMouseLeave}
                  src="img/photos/farmland-green.jpg"
                  alt="Lush green farmland stretching across the Kenyan highlands"
                  className="object-contain"
                />
              </div>
            </div>

            {/* for the rounded corner */}
            <svg
              className="invisible absolute size-0"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <filter id="flt_tag">
                  <feGaussianBlur
                    in="SourceGraphic"
                    stdDeviation="8"
                    result="blur"
                  />
                  <feColorMatrix
                    in="blur"
                    mode="matrix"
                    values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9"
                    result="flt_tag"
                  />
                  <feComposite
                    in="SourceGraphic"
                    in2="flt_tag"
                    operator="atop"
                  />
                </filter>
              </defs>
            </svg>
          </div>
        </div>

        <div className="-mt-80 flex w-full justify-center md:-mt-64 md:me-44 md:justify-end">
          <div className="flex h-full w-fit flex-col items-center md:items-start">
            <p className="mt-3 max-w-sm text-center font-circular-web text-violet-50 md:text-start">
              One name, three eras. AngaWatch started as a flood early-warning
              dashboard, grew into a community water and solar energy design,
              and is now an AI smart greenhouse platform — built with Gitahi
              Githinji on hardware and Neema Muru on IoT.
            </p>

            <a
              href="https://www.linkedin.com/company/angawatch"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                id="realm-btn"
                title="angawatch on linkedin"
                containerClass="mt-5"
              />
            </a>
          </div>
        </div>

        <div className="mt-20 w-full max-w-4xl px-5 md:px-10">
          <p className="font-general text-[10px] uppercase tracking-widest text-blue-50/40">
            recognition
          </p>

          <ul className="mt-6 grid grid-cols-1 gap-x-10 gap-y-5 font-general text-[10px] uppercase leading-relaxed tracking-wide text-blue-50/60 md:grid-cols-2">
            <li>
              kenya ai challenge 2026 — 2nd place in both the mercy corps
              agrifin and neo4j tracks, 600+ applicants
            </li>
            <li>
              africa youth skilling conference climate hackathon 2026 — 1st
              place, ksh 70,000, 200+ teams
            </li>
            <li>
              energy mentors &quot;power the community&quot; 2026 —
              distinguished design award + $4,200, 231 teams from 16 countries
              (community energy era)
            </li>
            <li>
              red bull basement kenya 2026 — national finalist, top 15 of
              3,000+ (flood early-warning era)
            </li>
            <li>
              ieee ies east africa industrial innovation summit 2026 —
              shortlisted
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default FloatingImage;
