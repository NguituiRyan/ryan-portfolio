import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";
import { TiLocationArrow } from "react-icons/ti";
import { useEffect, useState } from "react";

import Button from "./Button";
import VideoPreview from "./VideoPreview";

gsap.registerPlugin(ScrollTrigger);

const heroPhotos = [
  {
    src: "img/photos/hero-greenhouses.jpg",
    alt: "Rows of greenhouses on Kenyan farmland at golden hour",
  },
  {
    src: "img/photos/iot-electronics.jpg",
    alt: "IoT sensor electronics and wiring on a workbench",
  },
  {
    src: "img/photos/farmer-phone.jpg",
    alt: "Farmer in the field reading a crop alert on a phone",
  },
  {
    src: "img/photos/farmland-terraces.jpg",
    alt: "Terraced farmland curving across green highland hills",
  },
];

const Hero = () => {
  const [currentIndex, setCurrentIndex] = useState(1);
  const [hasClicked, setHasClicked] = useState(false);

  const [loading, setLoading] = useState(true);
  const [loadedImages, setLoadedImages] = useState(0);

  const totalImages = 4;

  const handleImageLoad = () => {
    setLoadedImages((prev) => prev + 1);
  };

  useEffect(() => {
    if (loadedImages === totalImages - 1) {
      setLoading(false);
    }
  }, [loadedImages]);

  const handleMiniImgClick = () => {
    setHasClicked(true);

    setCurrentIndex((prevIndex) => (prevIndex % totalImages) + 1);
  };

  useGSAP(
    () => {
      if (hasClicked) {
        gsap.set("#next-video", { visibility: "visible" });
        gsap.to("#next-video", {
          transformOrigin: "center center",
          scale: 1,
          width: "100%",
          height: "100%",
          duration: 1,
          ease: "power1.inOut",
        });
        gsap.from("#current-video", {
          transformOrigin: "center center",
          scale: 0,
          duration: 1.5,
          ease: "power1.inOut",
        });
      }
    },
    {
      dependencies: [currentIndex],
      revertOnUpdate: true,
    }
  );

  useGSAP(() => {
    gsap.set("#video-frame", {
      clipPath: "polygon(14% 0, 72% 0, 88% 90%, 0 95%)",
      borderRadius: "0% 0% 40% 10%",
    });
    gsap.from("#video-frame", {
      clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
      borderRadius: "0% 0% 0% 0%",
      ease: "power1.inOut",
      scrollTrigger: {
        trigger: "#video-frame",
        start: "center center",
        end: "bottom center",
        scrub: true,
      },
    });
  });

  const getPhoto = (index) => heroPhotos[index - 1];

  return (
    <div className="relative h-dvh w-screen overflow-x-hidden">
      {loading && (
        <div className="flex-center absolute z-[100] h-dvh w-screen overflow-hidden bg-violet-50">
          {/* https://uiverse.io/G4b413l/tidy-walrus-92 */}
          <div className="three-body">
            <div className="three-body__dot"></div>
            <div className="three-body__dot"></div>
            <div className="three-body__dot"></div>
          </div>
        </div>
      )}

      <div
        id="video-frame"
        className="relative z-10 h-dvh w-screen overflow-hidden rounded-lg bg-blue-75"
      >
        <div>
          <div className="mask-clip-path absolute-center absolute z-50 size-64 cursor-pointer overflow-hidden rounded-lg">
            <VideoPreview>
              <div
                onClick={handleMiniImgClick}
                className="origin-center scale-50 opacity-0 transition-all duration-500 ease-in hover:scale-100 hover:opacity-100"
              >
                <img
                  src={getPhoto((currentIndex % totalImages) + 1).src}
                  alt={getPhoto((currentIndex % totalImages) + 1).alt}
                  id="current-video"
                  className="size-64 origin-center scale-150 object-cover object-center"
                  onLoad={handleImageLoad}
                />
              </div>
            </VideoPreview>
          </div>

          <img
            src={getPhoto(currentIndex).src}
            alt={getPhoto(currentIndex).alt}
            id="next-video"
            className="absolute-center invisible absolute z-20 size-64 object-cover object-center"
            onLoad={handleImageLoad}
          />
          <img
            src={
              getPhoto(currentIndex === totalImages - 1 ? 1 : currentIndex).src
            }
            alt={
              getPhoto(currentIndex === totalImages - 1 ? 1 : currentIndex).alt
            }
            className="absolute left-0 top-0 size-full object-cover object-center"
            onLoad={handleImageLoad}
          />
        </div>

        <h1 className="special-font hero-heading absolute bottom-5 right-5 z-40 text-blue-75">
          NGUIT<b>U</b>I
        </h1>

        <div className="absolute left-0 top-0 z-40 size-full">
          <div className="mt-24 px-5 sm:px-10">
            <h1 className="special-font hero-heading text-blue-100">
              RY<b>A</b>N
            </h1>

            <p className="mb-5 max-w-64 font-robert-regular text-blue-100">
              Software developer & project lead from Nairobi. <br /> Building
              AI + IoT that protects African farms.
            </p>

            <a href="#projects">
              <Button
                id="view-projects"
                title="view projects"
                leftIcon={<TiLocationArrow />}
                containerClass="bg-yellow-300 flex-center gap-1"
              />
            </a>
          </div>
        </div>
      </div>

      <h1 className="special-font hero-heading absolute bottom-5 right-5 text-black">
        NGUIT<b>U</b>I
      </h1>
    </div>
  );
};

export default Hero;
