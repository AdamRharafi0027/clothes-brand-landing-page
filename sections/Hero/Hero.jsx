"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";

export default function HeroSection() {
  const [hover, setHover] = useState(false);
  return (
    <section
      className="relative min-h-screen flex items-center pt-20 overflow-hidden"
      style={{
        backgroundImage: "url('/assets/images/hero3.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full flex flex-col lg:flex-row items-start gap-12 h-full">
        {/* Text content on left */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-xl flex flex-col justify-start lg:basis-2/5 min-h-[70vh] py-10 text-black text-left"
        >
          <h1 className="text-6xl font-extrabold leading-tight drop-shadow-lg">
            Discover Your Perfect Urban Style
          </h1>
          <p className="mt-4 text-base max-w-md drop-shadow-md">
            Shop the latest collection of trendy T-Shirts & Casual Tops designed
            for comfort and style. Stand out wherever you go with [YourBrand].
          </p>

          {/* Button just after paragraph */}
          <Link
            href="#products"
            // className="mt-6 bg-black text-white px-8 py-3 rounded-full text-lg font-semibold shadow-lg transition transform hover:scale-105"
          >
            <button
              onMouseEnter={() => setHover(true)}
              onMouseLeave={() => setHover(false)}
              className="z-40 cursor-pointer group mt-6 bg-black text-white px-8 py-3 rounded-full text-lg border border-black flex items-center justify-center gap-4 hover:scale-105 transition-transform duration-300 overflow-hidden relative"
            >
              <span className="font-semibold">Get Started</span>
              <span className="w-10 h-6 relative flex items-center justify-center transform scale-75">
                <svg
                  width="66"
                  height="43"
                  viewBox="0 0 66 43"
                  xmlns="http://www.w3.org/2000/svg"
                  className="absolute"
                >
                  <g id="arrow" fill="none" fillRule="evenodd">
                    <path
                      id="arrow-icon-one"
                      d="M40.1543933,3.89485454 L43.9763149,0.139296592 C44.1708311,-0.0518420739 44.4826329,-0.0518571125 44.6771675,0.139262789 L65.6916134,20.7848311 C66.0855801,21.1718824 66.0911863,21.8050225 65.704135,22.1989893 L44.677098,42.8607841 C44.4825957,43.0519059 44.1708242,43.0519358 43.9762853,42.8608513 L40.1545186,39.1069479 C39.9575152,38.9134427 39.9546793,38.5968729 40.1481845,38.3998695 L56.9937789,21.8567812 C57.1908028,21.6632968 57.193672,21.3467273 57.0001876,21.1497035 L40.1545208,4.60825197 C39.9574869,4.41477773 39.9546013,4.09820839 40.1480756,3.90117456 Z"
                      fill={hover ? "#ffffff" : "#ffffff"}
                      className={`transition-all duration-500 ${
                        hover
                          ? "translate-x-0 animate-pulse"
                          : "-translate-x-[60%]"
                      }`}
                    />
                    <path
                      id="arrow-icon-two"
                      d="M20.1543933,3.89485454 L23.9763149,0.139296592 C24.1708311,-0.0518420739 24.4826329,-0.0518571125 24.6771675,0.139262789 L45.6916134,20.7848311 C46.0855801,21.1718824 46.0911863,21.8050225 45.704135,22.1989893 L24.677098,42.8607841 C24.4825957,43.0519059 24.1708242,43.0519358 23.9762853,42.8608513 L20.1545186,39.1069479 C19.9575152,38.9134427 19.9546793,38.5968729 20.1481845,38.3998695 L36.9937789,21.8567812 C37.1908028,21.6632968 37.193672,21.3467273 37.0001876,21.1497035 L20.1545208,4.60825197 C19.9574869,4.41477773 19.9546013,4.09820839 20.1480756,3.90117456 Z"
                      fill={hover ? "#ffffff" : "#ffffff"}
                      className={`transition-all duration-500 ${
                        hover
                          ? "translate-x-0 animate-pulse delay-150"
                          : "-translate-x-[30%]"
                      }`}
                    />
                    <path
                      id="arrow-icon-three"
                      d="M0.154393339,3.89485454 L3.97631488,0.139296592 C4.17083111,-0.0518420739 4.48263286,-0.0518571125 4.67716753,0.139262789 L25.6916134,20.7848311 C26.0855801,21.1718824 26.0911863,21.8050225 25.704135,22.1989893 L4.67709797,42.8607841 C4.48259567,43.0519059 4.17082418,43.0519358 3.97628526,42.8608513 L0.154518591,39.1069479 C-0.0424848215,38.9134427 -0.0453206733,38.5968729 0.148184538,38.3998695 L16.9937789,21.8567812 C17.1908028,21.6632968 17.193672,21.3467273 17.0001876,21.1497035 L0.15452076,4.60825197 C-0.0425130651,4.41477773 -0.0453986756,4.09820839 0.148075568,3.90117456 Z"
                      fill={hover ? "#ffffff" : "#ffffff"}
                      className={`transition-all duration-500 ${
                        hover
                          ? "translate-x-0 animate-pulse delay-300"
                          : "translate-x-0"
                      }`}
                    />
                  </g>
                </svg>
              </span>
            </button>
          </Link>
        </motion.div>

        {/* Empty right side on large screens */}
        <div className="lg:basis-3/5" />
      </div>

      {/* Waves SVG at bottom full width and stuck to bottom */}
      <div className="hidden md:block absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-[0] pointer-events-none">
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 1440 320"
    className="w-full h-[200px] block"
    preserveAspectRatio="none"
  >
    <path
      fill="#ffffff"
      fillOpacity="1"
      d="M0,0L60,21.3C120,43,240,85,360,101.3C480,117,600,107,720,128C840,149,960,203,1080,192C1200,181,1320,107,1380,69.3L1440,32L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"
    ></path>
  </svg>
</div>

    </section>
  );
}
