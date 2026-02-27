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
          Building the Future of Intelligence
        </p>

        <AnimatedTitle
          title="Architecting <b>Intell</b>igent <br /> Digital Systems"
          containerClass="mt-5 !text-black text-center"
        />

        <div className="about-subtext">
          <p>We build AI-powered digital systems designed for performance, clarity, and scale.</p>
          <p className="text-gray-500">
           From concept to deployment, every product is engineered with precision,
aesthetic depth, and intelligent automation at its core.
          </p>
        </div>
      </div>

      <div className="h-dvh w-screen" id="clip">
        <div className="mask-clip-path about-image">
        <video
  autoPlay
  loop
  muted
  playsInline
  className="absolute inset-0 w-full h-full object-cover"
>
  <source src="/videos/bg-about-1.mp4" type="video/mp4" />
</video>
        </div>
      </div>
    </div>
  );
};

export default About;
