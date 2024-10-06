"use client";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";
import heroImage from "@/assets/img/heroImage.png";
import { cv } from "@/assets/data/data";
import { portfolioUrl } from "@/assets/data/data";
const Hero = () => (
  <section
    id="hero"
    className="min-h-screen flex items-center bg-gradient-to-r from-slate-300 to-gray-300 text-foreground"
  >
    <div className="container mx-auto px-10">
      <div className="flex flex-col gap-20 md:flex-row items-center justify-between">
        <div className="md:w-1/5 mb-8 md:mb-0">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Bibek Dhungana
          </h1>
          <p className="text-xl md:text-2xl mb-6">
            Mechanical and Aerospace Engineer
          </p>
          <div className="flex flex-col space-y-2">
            <Button
              
              onClick={() => window.open(portfolioUrl, "_blank")}
              className="bg-white text-foreground/80 hover:text-foreground hover:bg-gray-300 px-0"
            >
              View Projects <ChevronRight className="my-2 md:ml-2 h-4 w-4 flex" />
            </Button>
    
            <Button
              onClick={() => window.open(cv, "_blank")}
              className="bg-white text-foreground/80 hover:text-foreground hover:bg-gray-300 px-0"
            >
              Download Resume <ChevronRight className="my-2 md:ml-2 h-4 w-4 flex" />
            </Button>
          </div>
                  
        </div>
        <div className="md:w-1/2 flex justify-center order-first md:order-last">
          <div className="relative w-64 h-64 md:w-96 md:h-96 rounded-full overflow-hidden ring-4 ring-white">
            <Image
              src={heroImage}
              alt="Bibek Dhungana"
              layout="fill"
              objectFit="cover"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
);
export default Hero;
