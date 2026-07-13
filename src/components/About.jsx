import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";

import AnimatedTitle from "./AnimatedTitle";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  useGSAP(() => {
    const clipAnimation = gsap.timeline({
      scrollTrigger: {
        trigger: "#clip",
        start: "center center",
        end: "+=800 center",
        scrub: 0.5,
        pin: true,
        pinSpacing: true,
      },
    });

    clipAnimation.to(".mask-clip-path", {
      width: "100vw",
      height: "100vh",
      borderRadius: 0,
    });
  });

  return (
    <div id="about" className="min-h-screen w-screen">
      <div className="relative mb-8 mt-36 flex flex-col items-center gap-5">
        <p className="font-general text-sm uppercase md:text-[10px]">
          Hello, I&apos;m Ryan Nguitui
        </p>

        <AnimatedTitle
          title="Buildi<b>n</b>g technology that <br /> protects African f<b>a</b>rms"
          containerClass="mt-5 !text-black text-center"
        />

        <div className="about-subtext">
          <p>
            Engineering student at Strathmore University, Nairobi — Dean&apos;s List
            2025/26
          </p>
          <p className="text-gray-500">
            Co-founder of AngaWatch, a smart greenhouse platform where AI spots
            crop diseases early and sends treatment advice to farmers by
            WhatsApp and SMS, in English and Kiswahili
          </p>
        </div>
      </div>

      <div className="h-dvh w-screen" id="clip">
        <div className="mask-clip-path about-image">
          <img
            src="img/photos/greenhouse-tunnels.jpg"
            alt="Rows of greenhouse tunnels stretching across Kenyan farmland"
            className="absolute left-0 top-0 size-full object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default About;
