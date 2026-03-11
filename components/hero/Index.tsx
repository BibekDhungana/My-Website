"use client";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";
import heroImage from "@/assets/img/heroImage.png";
import { cv } from "@/assets/data/data";
import { portfolioUrl } from "@/assets/data/data";
import { motion } from "framer-motion";

const Hero = () => (
  <section
    id="hero"
    className="min-h-screen flex items-center relative overflow-hidden"
  >
    {/* Aerospace gradient background */}
    <div className="absolute inset-0 bg-gradient-to-br from-[hsl(215,60%,8%)] via-[hsl(215,50%,15%)] to-[hsl(200,60%,25%)]" />
    
    {/* Star field overlay */}
    <div className="star-field" />

    {/* Horizon glow */}
    <div className="absolute bottom-0 left-0 right-0 h-[40%] bg-gradient-to-t from-[hsl(200,80%,60%,0.15)] to-transparent" />
    
    {/* Grid lines (runway/aviation feel) */}
    <div className="absolute inset-0 opacity-[0.03]" style={{
      backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
      backgroundSize: '60px 60px'
    }} />

    <div className="container mx-auto px-10 relative z-10">
      <div className="flex flex-col gap-20 md:flex-row items-center justify-between">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="md:w-1/2 mb-8 md:mb-0"
        >
          {/* Tagline */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="flex items-center gap-2 mb-4"
          >
            <div className="h-[1px] w-8 bg-[hsl(200,80%,60%)]" />
            <span className="text-[hsl(200,80%,60%)] text-sm font-medium tracking-widest uppercase">
              Aerospace Engineer
            </span>
          </motion.div>

          <h1 className="text-4xl md:text-6xl font-bold mb-4 text-white leading-tight">
            Bibek<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[hsl(200,80%,60%)] to-[hsl(213,80%,45%)]">
              Dhungana
            </span>
          </h1>
          <p className="text-lg md:text-xl mb-8 text-[hsl(210,30%,75%)] max-w-lg">
            UAV Design &bull; Flight Dynamics &bull; CFD &bull; Machine Learning
          </p>
          
          <div className="flex flex-wrap gap-4">
            <Button
              onClick={() => window.open(portfolioUrl, "_blank")}
              className="bg-[hsl(213,80%,45%)] text-white hover:bg-[hsl(213,80%,55%)] px-6 py-3 rounded-lg transition-all duration-300 hover:shadow-[0_0_20px_rgba(59,130,246,0.4)]"
            >
              View Projects <ChevronRight className="ml-2 h-4 w-4" />
            </Button>

            <Button
              onClick={() => window.open(cv, "_blank")}
              className="bg-transparent border border-[hsl(200,80%,60%)] text-[hsl(200,80%,60%)] hover:bg-[hsl(200,80%,60%,0.1)] px-6 py-3 rounded-lg transition-all duration-300"
            >
              Download Resume <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          {/* Quick stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="flex gap-8 mt-10 pt-8 border-t border-white/10"
          >
            <div>
              <div className="text-2xl font-bold text-white">5+</div>
              <div className="text-xs text-[hsl(210,30%,60%)] uppercase tracking-wider">Years Exp</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white">4+</div>
              <div className="text-xs text-[hsl(210,30%,60%)] uppercase tracking-wider">Publications</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white">2</div>
              <div className="text-xs text-[hsl(210,30%,60%)] uppercase tracking-wider">UAVs Built</div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="md:w-1/2 flex justify-center order-first md:order-last"
        >
          <div className="relative">
            {/* Glow ring behind image */}
            <div className="absolute inset-0 w-64 h-64 md:w-96 md:h-96 rounded-full bg-gradient-to-br from-[hsl(200,80%,60%,0.3)] to-[hsl(213,80%,45%,0.1)] blur-xl" />
            <div className="relative w-64 h-64 md:w-96 md:h-96 rounded-full overflow-hidden ring-2 ring-[hsl(200,80%,60%,0.5)] shadow-[0_0_40px_rgba(56,189,248,0.15)]">
              <Image
                src={heroImage}
                alt="Bibek Dhungana"
                layout="fill"
                objectFit="cover"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);
export default Hero;
