import { useState, useRef } from "react";
import { TiLocationArrow } from "react-icons/ti";

export const BentoTilt = ({ children, className = "" }) => {
  const [transformStyle, setTransformStyle] = useState("");
  const itemRef = useRef(null);

  const handleMouseMove = (event) => {
    if (!itemRef.current) return;

    const { left, top, width, height } =
      itemRef.current.getBoundingClientRect();

    const relativeX = (event.clientX - left) / width;
    const relativeY = (event.clientY - top) / height;

    const tiltX = (relativeY - 0.5) * 5;
    const tiltY = (relativeX - 0.5) * -5;

    const newTransform = `perspective(700px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(.95, .95, .95)`;
    setTransformStyle(newTransform);
  };

  const handleMouseLeave = () => {
    setTransformStyle("");
  };

  return (
    <div
      ref={itemRef}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform: transformStyle }}
    >
      {children}
    </div>
  );
};

export const BentoCard = ({ src, alt, title, description, href, linkText }) => {
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [hoverOpacity, setHoverOpacity] = useState(0);
  const hoverButtonRef = useRef(null);

  const handleMouseMove = (event) => {
    if (!hoverButtonRef.current) return;
    const rect = hoverButtonRef.current.getBoundingClientRect();

    setCursorPosition({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    });
  };

  const handleMouseEnter = () => setHoverOpacity(1);
  const handleMouseLeave = () => setHoverOpacity(0);

  return (
    <div className="relative size-full">
      <img
        src={src}
        alt={alt}
        className="absolute left-0 top-0 size-full object-cover object-center"
      />
      <div className="relative z-10 flex size-full flex-col justify-between p-5 text-blue-50">
        <div>
          <h1 className="bento-title special-font">{title}</h1>
          {description && (
            <p className="mt-3 max-w-64 text-xs md:text-base">{description}</p>
          )}
        </div>

        {href && (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            ref={hoverButtonRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className="border-hsla relative flex w-fit cursor-pointer items-center gap-1 overflow-hidden rounded-full bg-black px-5 py-2 text-xs uppercase text-white/20"
          >
            {/* Radial gradient hover effect */}
            <div
              className="pointer-events-none absolute -inset-px opacity-0 transition duration-300"
              style={{
                opacity: hoverOpacity,
                background: `radial-gradient(100px circle at ${cursorPosition.x}px ${cursorPosition.y}px, #656fe288, #00000026)`,
              }}
            />
            <TiLocationArrow className="relative z-20" />
            <p className="relative z-20">{linkText}</p>
          </a>
        )}
      </div>
    </div>
  );
};

const Features = () => (
  <section id="projects" className="bg-black pb-52">
    <div className="container mx-auto px-3 md:px-10">
      <div className="px-5 py-32">
        <p className="font-circular-web text-lg text-blue-50">
          what I have been building
        </p>
        <p className="max-w-md font-circular-web text-lg text-blue-50 opacity-50">
          Real products for real farms — built, shipped, and awarded across
          Kenya and beyond.
        </p>
      </div>

      <BentoTilt className="border-hsla relative mb-7 h-96 w-full overflow-hidden rounded-md md:h-[65vh]">
        <BentoCard
          src="img/photos/tomato-modern.jpg"
          alt="Ripe tomatoes growing in a modern smart greenhouse"
          title={
            <>
              angaw<b>a</b>tch
            </>
          }
          description="AI smart greenhouse platform built in Nairobi. Detects crop diseases early and sends treatment advice to farmers by WhatsApp and SMS, in English and Kiswahili. 2nd place in both the Mercy Corps AgriFin and Neo4j tracks at the Kenya AI Challenge 2026."
          href="https://angawatch-site.vercel.app"
          linkText="visit site"
        />
      </BentoTilt>

      <div className="grid h-[135vh] w-full grid-cols-2 grid-rows-3 gap-7">
        <BentoTilt className="bento-tilt_1 row-span-1 md:col-span-1 md:row-span-2">
          <BentoCard
            src="img/photos/flood-aerial.jpg"
            alt="Aerial view of floodwaters spreading across a landscape"
            title={
              <>
                early w<b>a</b>rning
              </>
            }
            description="The first AngaWatch — a real-time flood early-warning dashboard for communities at risk. Red Bull Basement Kenya national finalist, top 15 of 3,000+."
            href="https://github.com/NguituiRyan/Anga-Watch-Replit-Dashboard"
            linkText="view code"
          />
        </BentoTilt>

        <BentoTilt className="bento-tilt_1 row-span-1 ms-32 md:col-span-1 md:ms-0">
          <BentoCard
            src="img/photos/solar-install.jpg"
            alt="Technicians installing solar panels for a community energy project"
            title={
              <>
                p<b>o</b>wer the community
              </>
            }
            description="Water and solar community energy design, built with Gitahi Githinji. Distinguished Design Award + $4,200 at Energy Mentors 2026 — Kenya's sole finalist among 231 teams from 16 countries."
          />
        </BentoTilt>

        <BentoTilt className="bento-tilt_1 me-14 md:col-span-1 md:me-0">
          <BentoCard
            src="img/photos/farmer-greenhouse.jpg"
            alt="Farmer tending crops inside a greenhouse tunnel"
            title={
              <>
                m<b>o</b>tion site
              </>
            }
            description="The AngaWatch marketing site — a scroll-driven motion experience built with Vite, React, Tailwind, and GSAP ScrollTrigger."
            href="https://github.com/NguituiRyan/angawatch-site"
            linkText="view code"
          />
        </BentoTilt>

        <BentoTilt className="bento-tilt_2">
          <div className="flex size-full flex-col justify-between bg-violet-300 p-5">
            <h1 className="bento-title special-font max-w-64 text-black">
              M<b>o</b>re shipping s<b>o</b>on.
            </h1>

            <TiLocationArrow className="m-5 scale-[5] self-end" />
          </div>
        </BentoTilt>

        <BentoTilt className="bento-tilt_2">
          <img
            src="img/photos/iot-device.jpg"
            alt="Close-up of an IoT sensor device used for greenhouse monitoring"
            className="size-full object-cover object-center"
          />
        </BentoTilt>
      </div>
    </div>
  </section>
);

export default Features;
