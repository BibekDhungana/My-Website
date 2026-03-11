"use client";
import React, { useEffect } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

const AirplaneScroll = () => {
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const handleResize = () => {};
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Smooth spring for airplane position
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  // Airplane moves from left to right across the viewport as you scroll
  const airplaneX = useTransform(smoothProgress, [0, 1], ["-10vw", "95vw"]);
  // Gentle vertical oscillation simulating flight path
  const airplaneY = useTransform(
    smoothProgress,
    [0, 0.15, 0.3, 0.45, 0.6, 0.75, 0.9, 1],
    [
      "12vh", "18vh", "10vh", "20vh", "8vh", "22vh", "14vh", "16vh",
    ]
  );
  // Subtle tilt based on scroll direction
  const airplaneRotate = useTransform(
    smoothProgress,
    [0, 0.1, 0.2, 0.35, 0.5, 0.65, 0.8, 0.9, 1],
    [-5, -8, -3, -10, -5, -8, -3, -6, -5]
  );

  // Contrail opacity based on scroll velocity
  const contrailWidth = useTransform(smoothProgress, [0, 1], [80, 200]);
  const contrailOpacity = useTransform(smoothProgress, [0, 0.01, 0.99, 1], [0, 0.6, 0.6, 0]);

  return (
    <div className="fixed inset-0 pointer-events-none z-40 overflow-hidden">
      {/* Airplane SVG */}
      <motion.div
        style={{
          x: airplaneX,
          y: airplaneY,
          rotate: airplaneRotate,
        }}
        className="absolute"
      >
        {/* Contrail / vapor trail */}
        <motion.div
          style={{
            width: contrailWidth,
            opacity: contrailOpacity,
          }}
          className="absolute top-1/2 right-full -translate-y-1/2 h-[2px]"
        >
          <div className="w-full h-full bg-gradient-to-l from-white/70 via-white/30 to-transparent rounded-full" />
          <div className="w-[80%] h-[1px] mt-[3px] bg-gradient-to-l from-white/40 via-white/15 to-transparent rounded-full" />
          <div className="w-[80%] h-[1px] -mt-[7px] bg-gradient-to-l from-white/40 via-white/15 to-transparent rounded-full" />
        </motion.div>

        {/* Airplane SVG icon */}
        <svg
          width="48"
          height="48"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-lg"
          style={{ filter: "drop-shadow(0 2px 8px rgba(0,80,160,0.4))" }}
        >
          <path
            d="M22 2L11 13"
            stroke="hsl(213, 80%, 45%)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M22 2L15 22L11 13L2 9L22 2Z"
            fill="hsl(213, 80%, 45%)"
            fillOpacity="0.15"
            stroke="hsl(213, 80%, 45%)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Airplane body */}
          <path
            d="M21.5 2.5L2.5 9.5L10.5 12.5L13.5 20.5L21.5 2.5Z"
            fill="hsl(200, 80%, 60%)"
            fillOpacity="0.3"
          />
        </svg>
      </motion.div>

      {/* Floating clouds that drift as you scroll */}
      <CloudLayer progress={smoothProgress} />
    </div>
  );
};

const CloudLayer = ({ progress }: { progress: ReturnType<typeof useSpring> }) => {
  const cloud1X = useTransform(progress, [0, 1], ["100vw", "-200px"]);
  const cloud2X = useTransform(progress, [0, 1], ["80vw", "-300px"]);
  const cloud3X = useTransform(progress, [0, 1], ["120vw", "-150px"]);

  return (
    <>
      <motion.div
        style={{ x: cloud1X }}
        className="absolute top-[15%] opacity-20"
      >
        <CloudSVG size={120} />
      </motion.div>
      <motion.div
        style={{ x: cloud2X }}
        className="absolute top-[45%] opacity-15"
      >
        <CloudSVG size={90} />
      </motion.div>
      <motion.div
        style={{ x: cloud3X }}
        className="absolute top-[75%] opacity-10"
      >
        <CloudSVG size={140} />
      </motion.div>
    </>
  );
};

const CloudSVG = ({ size = 100 }: { size?: number }) => (
  <svg
    width={size}
    height={size * 0.5}
    viewBox="0 0 200 100"
    fill="white"
    xmlns="http://www.w3.org/2000/svg"
  >
    <ellipse cx="70" cy="65" rx="60" ry="25" fillOpacity="0.5" />
    <ellipse cx="100" cy="50" rx="50" ry="30" fillOpacity="0.6" />
    <ellipse cx="140" cy="60" rx="45" ry="22" fillOpacity="0.4" />
    <ellipse cx="110" cy="40" rx="35" ry="20" fillOpacity="0.7" />
  </svg>
);

export default AirplaneScroll;
