// import gsap from "gsap";
// import { useGSAP } from "@gsap/react";
// import { ScrollTrigger } from "gsap/all";
// import { TiLocationArrow } from "react-icons/ti";
// import { useEffect, useRef, useState } from "react";

// import Button from "./Button";
// import VideoPreview from "./VideoPreview";

// gsap.registerPlugin(ScrollTrigger);

// const Hero = () => {
//   const [currentIndex, setCurrentIndex] = useState(1);
//   const [hasClicked, setHasClicked] = useState(false);

//   const [loading, setLoading] = useState(true);
//   const [loadedVideos, setLoadedVideos] = useState(0);

//   const totalVideos = 4;
//   const nextVdRef = useRef(null);

//   const handleVideoLoad = () => {
//     setLoadedVideos((prev) => prev + 1);
//   };

//   useEffect(() => {
//     if (loadedVideos === totalVideos - 1) {
//       setLoading(false);
//     }
//   }, [loadedVideos]);

//   const handleMiniVdClick = () => {
//     setHasClicked(true);

//     setCurrentIndex((prevIndex) => (prevIndex % totalVideos) + 1);
//   };

//   useGSAP(
//     () => {
//       if (hasClicked) {
//         gsap.set("#next-video", { visibility: "visible" });
//         gsap.to("#next-video", {
//           transformOrigin: "center center",
//           scale: 1,
//           width: "100%",
//           height: "100%",
//           duration: 1,
//           ease: "power1.inOut",
//           onStart: () => nextVdRef.current.play(),
//         });
//         gsap.from("#current-video", {
//           transformOrigin: "center center",
//           scale: 0,
//           duration: 1.5,
//           ease: "power1.inOut",
//         });
//       }
//     },
//     {
//       dependencies: [currentIndex],
//       revertOnUpdate: true,
//     }
//   );

//   useGSAP(() => {
//     gsap.set("#video-frame", {
//       clipPath: "polygon(14% 0, 72% 0, 88% 90%, 0 95%)",
//       borderRadius: "0% 0% 40% 10%",
//     });
//     gsap.from("#video-frame", {
//       clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
//       borderRadius: "0% 0% 0% 0%",
//       ease: "power1.inOut",
//       scrollTrigger: {
//         trigger: "#video-frame",
//         start: "center center",
//         end: "bottom center",
//         scrub: true,
//       },
//     });
//   });

//   const getVideoSrc = (index) => `videos/bg-hero-1.mp4`;

//   return (
//     <div className="relative h-dvh w-screen overflow-x-hidden">
//       {loading && (
//         <div className="flex-center absolute z-[100] h-dvh w-screen overflow-hidden bg-violet-50">
//           {/* https://uiverse.io/G4b413l/tidy-walrus-92 */}
//           <div className="three-body">
//             <div className="three-body__dot"></div>
//             <div className="three-body__dot"></div>
//             <div className="three-body__dot"></div>
//           </div>
//         </div>
//       )}

//       <div
//         id="video-frame"
//         className="relative z-10 h-dvh w-screen overflow-hidden rounded-lg bg-blue-75"
//       >
//         <div>
//           <div className="mask-clip-path absolute-center absolute z-50 size-64 cursor-pointer overflow-hidden rounded-lg">
//             <VideoPreview>
//               <div
//                 onClick={handleMiniVdClick}
//                 className="origin-center scale-50 opacity-0 transition-all duration-500 ease-in hover:scale-100 hover:opacity-100"
//               >
//                 <video
//                   ref={nextVdRef}
//                   src={getVideoSrc((currentIndex % totalVideos) + 1)}
//                   loop
//                   muted
//                   playsInline
//                   preload="metadata"
//                   id="current-video"
//                   className="size-64 origin-center scale-150 object-cover object-center"
//                   onLoadedData={handleVideoLoad}
//                 />
//               </div>
//             </VideoPreview>
//           </div>

//             <video
//               ref={nextVdRef}
//               src={getVideoSrc(currentIndex)}
//               loop
//               muted
//               preload="none"
//               playsInline
//               id="next-video"
//               className="absolute-center invisible absolute z-20 size-64 object-cover object-center"
//               onLoadedData={handleVideoLoad}
//             />
//           <video
//             src={getVideoSrc(
//               currentIndex === totalVideos - 1 ? 1 : currentIndex
//             )}
//             autoPlay
//             loop
//             muted
//              preload="none"
//              playsInline
//             className="absolute left-0 top-0 size-full object-cover object-center"
//             onLoadedData={handleVideoLoad}
//           />
//         </div>

//         <h1 className="special-font hero-heading absolute bottom-5 right-5 z-40 text-blue-75">
//           INTELLIG<b>E</b>NCE
//         </h1>

//         <div className="absolute left-0 top-0 z-40 size-full">
//           <div className="mt-24 px-5 sm:px-10">
//             <h1 className="special-font hero-heading text-blue-100">
//               reim<b>a</b>gine 
//             </h1>

//             <p className="mb-5 max-w-64 font-robert-regular text-blue-100">
//                Transform ideas into immersive,<br/> AI-powered platforms designed
//   for performance, scale, and visual excellence.
//             </p>

//               <Button
//                 id="explore-work"
//                 title="Explore Work"
//                 leftIcon={<TiLocationArrow />}
//                 containerClass="bg-yellow-300 flex-center gap-1"
//               />
//           </div>
//         </div>
//       </div>

//       <h1 className="special-font hero-heading absolute bottom-5 right-5 text-black">
//        INTELLIG<b>E</b>NCE
//       </h1>
//     </div>
//   );
// };

// export default Hero;

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";
import { TiLocationArrow } from "react-icons/ti";
import { useEffect, useRef, useState } from "react";

import Button from "./Button";
import VideoPreview from "./VideoPreview";

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const [currentIndex, setCurrentIndex] = useState(1);
  const [hasClicked, setHasClicked] = useState(false);
  const [loading, setLoading] = useState(true);

  const totalVideos = 1;

  const previewRef = useRef(null);
  const nextVideoRef = useRef(null);
  const bgVideoRef = useRef(null);

  /* ---------------------------------- */
  /* VIDEO LOAD HANDLER (only bg video) */
  /* ---------------------------------- */
  const handleBackgroundLoaded = () => {
    setLoading(false);
  };

  /* -------------------------- */
  /* HANDLE MINI VIDEO CLICK    */
  /* -------------------------- */
  const handleMiniVdClick = () => {
    setHasClicked(true);
    setCurrentIndex((prev) => (prev % totalVideos) + 1);
  };

  /* -------------------------- */
  /* GSAP TRANSITION ANIMATION  */
  /* -------------------------- */
  useGSAP(
    () => {
      if (!hasClicked || !nextVideoRef.current) return;

      const tl = gsap.timeline();

      tl.set(nextVideoRef.current, { visibility: "visible" })
        .to(nextVideoRef.current, {
          scale: 1,
          width: "100%",
          height: "100%",
          duration: 1,
          ease: "power1.inOut",
          onStart: () => nextVideoRef.current.play(),
        })
        .from(
          previewRef.current,
          {
            scale: 0,
            duration: 1.2,
            ease: "power1.inOut",
          },
          "<"
        );
    },
    { dependencies: [currentIndex], revertOnUpdate: true }
  );

  /* -------------------------- */
  /* SCROLL CLIP ANIMATION      */
  /* -------------------------- */
  useGSAP(() => {
    const ctx = gsap.context(() => {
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

    return () => ctx.revert();
  });

  const getVideoSrc = (index) => `/videos/bg-hero-1.mp4`;

  return (
    <div className="relative h-screen w-screen overflow-x-hidden">
      {/* ---------------- LOADER ---------------- */}
      {loading && (
        <div className="flex-center absolute z-[100] h-screen w-screen bg-violet-50">
          <div className="three-body">
            <div className="three-body__dot"></div>
            <div className="three-body__dot"></div>
            <div className="three-body__dot"></div>
          </div>
        </div>
      )}

      {/* ---------------- VIDEO FRAME ---------------- */}
      <div
        id="video-frame"
        className="relative z-10 h-screen w-screen overflow-hidden rounded-lg bg-blue-75"
      >
        {/* -------- MINI PREVIEW -------- */}
        {/* <div className="mask-clip-path absolute-center absolute z-50 size-64 cursor-pointer overflow-hidden rounded-lg">
          <VideoPreview>
            <div
              // onClick={handleMiniVdClick}
              // className="origin-center scale-75 opacity-80 transition-all duration-500 hover:scale-100 hover:opacity-100"
            >
              <video
                ref={previewRef}
                src={getVideoSrc((currentIndex % totalVideos) + 1)}
                loop
                muted
                playsInline
                preload="metadata"
                className="size-64 object-cover"
              />
            </div>
          </VideoPreview>
        </div> */}

        {/* -------- NEXT VIDEO (Lazy Mounted) -------- */}
        {/* {hasClicked && (
          <video
            ref={nextVideoRef}
            src={getVideoSrc(currentIndex)}
            loop
            muted
            playsInline
            preload="metadata"
            className="absolute-center invisible absolute z-20 object-cover"
          />
        )} */}

        {/* -------- BACKGROUND VIDEO (Only Critical Load) -------- */}
        <video
          ref={bgVideoRef}
          src={getVideoSrc(
            currentIndex === totalVideos ? 1 : currentIndex
          )}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster="/images/hero-poster.webp"
          className="absolute left-0 top-0 size-full object-cover"
          onLoadedData={handleBackgroundLoaded}
        />

        {/* -------- CONTENT -------- */}
        <h1 className="special-font hero-heading absolute bottom-5 right-5 z-40 text-blue-75">
          INTELLIG<b>E</b>NCE
        </h1>

        <div className="absolute left-0 top-0 z-40 size-full">
          <div className="mt-24 px-5 sm:px-10">
            <h1 className="special-font hero-heading text-blue-100">
              reim<b>a</b>gine
            </h1>

            <p className="mb-5 max-w-64 font-robert-regular text-blue-100">
              Transform ideas into immersive,
              <br />
              AI-powered platforms designed for performance,
              scale, and visual excellence.
            </p>

            <Button
              id="explore-work"
              title="Explore Work"
              leftIcon={<TiLocationArrow />}
              containerClass="bg-yellow-300 flex-center gap-1"
            />
          </div>
        </div>
      </div>

      <h1 className="special-font hero-heading absolute bottom-5 right-5 text-black">
        INTELLIG<b>E</b>NCE
      </h1>
    </div>
  );
};

export default Hero;