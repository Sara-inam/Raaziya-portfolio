"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef, useEffect, useState } from "react";

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref });

  const yText = useTransform(scrollYProgress, [0, 1], [0, -30]);
  const scaleImg = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  // ✅ FIX: hydration safe bubbles
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section
      ref={ref}
      id="home"
      className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 pt-24 bg-black overflow-hidden"
    >
      {/* 🌌 GRID BACKGROUND */}
      <div className="absolute inset-0 opacity-[0.05]">
        <div className="w-full h-full bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      {/* 🌌 GLOBAL GLOW */}
      <div className="absolute inset-0">
        <div className="absolute w-[500px] h-[500px] bg-blue-600/10 blur-[140px] top-10 left-10 rounded-full" />
        <div className="absolute w-[400px] h-[400px] bg-purple-600/10 blur-[140px] bottom-10 right-10 rounded-full" />
      </div>

      {/* ✨ FLOATING BUBBLES (FIXED) */}
      <div className="absolute inset-0 overflow-hidden">
        {mounted &&
          [...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-3 h-3 bg-blue-400/20 rounded-full blur-sm"
              initial={{
                x: (i * 80) % 1000, // ✅ FIXED deterministic position
                y: (i * 120) % 800,
                scale: 0.5 + (i % 3) * 0.3,
              }}
              animate={{
                y: [0, -60, 0],
                opacity: [0.2, 0.6, 0.2],
              }}
              transition={{
                duration: 6 + (i % 5),
                repeat: Infinity,
                delay: i * 0.2,
              }}
            />
          ))}
      </div>

      {/* FLOATING ORBS */}
      <motion.div
        animate={{ y: [0, -40, 0] }}
        transition={{ duration: 15, repeat: Infinity }}
        className="absolute w-56 h-56 bg-blue-500/10 blur-3xl rounded-full top-20 left-10"
      />

      <motion.div
        animate={{ y: [0, 50, 0] }}
        transition={{ duration: 18, repeat: Infinity }}
        className="absolute w-52 h-52 bg-purple-500/10 blur-3xl rounded-full bottom-20 right-10"
      />

      {/* MAIN GRID */}
      <div className="relative z-10 max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">

        {/* LEFT */}
        <motion.div
          style={{ y: yText }}
          className="text-center lg:text-left space-y-5 sm:space-y-6"
        >
          <p className="text-xs sm:text-sm tracking-[4px] text-blue-400 uppercase">
            Full Stack Developer
          </p>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[0.95]">
            Build <br />
            <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Modern Digital
            </span>
            <br />
            <span className="text-white/90">Experiences</span>
          </h1>

          <p className="text-gray-400 max-w-md mx-auto lg:mx-0 text-sm sm:text-base">
            I build fast, scalable, and modern web applications using React, Next.js,
            and backend technologies like Python (Django, Flask) and the MERN stack.
          </p>

         <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
  <a
    href="#about"
    className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl text-white font-semibold hover:scale-105 transition text-center"
  >
    Hire Me
  </a>

  
</div>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          style={{ scale: scaleImg }}
          className="flex justify-center relative"
        >
          {/* GLOW */}
          <div className="absolute w-[380px] h-[380px] sm:w-[420px] sm:h-[420px] bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 blur-3xl rounded-full animate-pulse" />

          {/* CARD */}
          <motion.div
            whileHover={{
              rotateY: 15,
              rotateX: -10,
              scale: 1.08,
            }}
            transition={{ type: "spring", stiffness: 120 }}
            className="relative w-[260px] h-[260px] sm:w-[320px] sm:h-[320px] md:w-[360px] md:h-[360px] transform-gpu z-10"
          >
            <div className="absolute inset-0 rounded-full border border-blue-500/30 animate-pulse" />
            <div className="absolute inset-3 rounded-full border border-purple-500/30" />

            <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white/10 shadow-2xl">
              <Image
                src="/profile.jpeg"
                alt="hero"
                fill
                className="object-cover object-top"
                priority
              />
            </div>

            <div className="absolute inset-0 rounded-full bg-white/5 opacity-0 hover:opacity-100 transition" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}