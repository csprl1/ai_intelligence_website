import clsx from "clsx";
import gsap from "gsap";
import { useWindowScroll } from "react-use";
import { useEffect, useRef, useState } from "react";
import { TiLocationArrow } from "react-icons/ti";

import Button from "./Button";

const navItems = ["Home", "Solutions", "Architecture", "About", "Contact"];

const NavBar = () => {
  // State for toggling audio and visual indicator
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [isIndicatorActive, setIsIndicatorActive] = useState(false);

  // Refs for audio and navigation container
  const audioElementRef = useRef(null);
  const navContainerRef = useRef(null);

  const { y: currentScrollY } = useWindowScroll();
  const [isNavVisible, setIsNavVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  // Toggle audio and visual indicator
  const toggleAudioIndicator = () => {
    setIsAudioPlaying((prev) => !prev);
    setIsIndicatorActive((prev) => !prev);
  };

  // Manage audio playback
  useEffect(() => {
    if (isAudioPlaying) {
      audioElementRef.current.play();
    } else {
      audioElementRef.current.pause();
    }
  }, [isAudioPlaying]);

  useEffect(() => {
    if (currentScrollY === 0) {
      // Topmost position: show navbar without floating-nav
      setIsNavVisible(true);
      navContainerRef.current.classList.remove("floating-nav");
    } else if (currentScrollY > lastScrollY) {
      // Scrolling down: hide navbar and apply floating-nav
      setIsNavVisible(false);
      navContainerRef.current.classList.add("floating-nav");
    } else if (currentScrollY < lastScrollY) {
      // Scrolling up: show navbar with floating-nav
      setIsNavVisible(true);
      navContainerRef.current.classList.add("floating-nav");
    }

    setLastScrollY(currentScrollY);
  }, [currentScrollY, lastScrollY]);

  useEffect(() => {
    gsap.to(navContainerRef.current, {
      y: isNavVisible ? 0 : -100,
      opacity: isNavVisible ? 1 : 0,
      duration: 0.2,
    });
  }, [isNavVisible]);

  return (
    <div
      ref={navContainerRef}
      className=" 
fixed left-1/2 top-10 z-50 
w-[95%] max-w-6xl 
-translate-x-1/2 
transition-all duration-500
"
    >
      <header className="absolute top-1/2 w-full -translate-y-1/2">
       <nav className="
flex h-16 items-center justify-between 
px-6 
rounded-2xl 
border border-white/10
bg-white/5 
backdrop-blur-xl
shadow-[0_8px_30px_rgba(0,0,0,0.3)]
">
          {/* Logo and Product button */}
          <div className="flex items-center gap-7">
            <div className="flex items-center gap-3">
  {/* <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600/20 backdrop-blur-md border border-violet-500/30">
    <img src="/img/logo.png" alt="logo" className="w-6" />
  </div> */}
  <span className="text-sm tracking-widest uppercase text-white/80">
    Aevion
  </span>
</div>

            {/* <Button
              id="product-button"
              title="Products"
              rightIcon={<TiLocationArrow />}
              containerClass="
hidden md:flex items-center gap-2
px-5 py-2
rounded-full
bg-violet-600
text-white
hover:bg-violet-500
transition-all duration-300
shadow-lg shadow-violet-600/30
"
            /> */}
          </div>

          {/* Navigation Links and Audio Button */}
          <div className="flex h-full items-center">
            <div className="hidden md:block">
              {navItems.map((item, index) => (
                <a
                  key={index}
                  href={`#${item.toLowerCase()}`}
                  className="
relative px-4 py-2 
text-sm uppercase tracking-wider
text-white/70
transition-colors duration-300
hover:text-white
after:absolute after:left-1/2 after:-bottom-1
after:h-[2px] after:w-0
after:-translate-x-1/2
after:bg-violet-500
after:transition-all after:duration-30
hover:after:w-6
"
                >
                  {item}
                </a>
              ))}
            </div>

            <button
              onClick={toggleAudioIndicator}
              className="
ml-8 flex items-end gap-[3px]
opacity-70 hover:opacity-100
transition-opacity duration-300
"
            >
              <audio
                ref={audioElementRef}
                className="hidden"
                src="/audio/loop.mp3"
                loop
              />
              {[1, 2, 3, 4].map((bar) => (
                <div
                  key={bar}
                  className={clsx("indicator-line", {
                    active: isIndicatorActive,
                  })}
                  style={{
                    animationDelay: `${bar * 0.1}s`,
                  }}
                />
              ))}
            </button>
          </div>
        </nav>
      </header>
    </div>
  );
};

export default NavBar;
