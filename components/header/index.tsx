"use client";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Plane } from "lucide-react";
import { Button } from "../ui/button";
import Link from "next/link";
import { useState } from "react";
import React from "react";
import { portfolioUrl } from "@/assets/data/data";

const Header = ({
  activeSection,
  sections,
}: {
  activeSection: string;
  sections: string[];
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const NavLinks = ({ onClick = () => {} }) => (
    <>
      {sections.slice(1).map((section) => (
        <Link
          key={section}
          className={`transition-all duration-300 hover:text-[hsl(200,80%,60%)] ${
            activeSection === section
              ? "text-[hsl(200,80%,60%)] font-semibold"
              : "text-white/70"
          }`}
          href={`#${section}`}
          onClick={onClick}
        >
          {section.charAt(0).toUpperCase() + section.slice(1)}
        </Link>
      ))}
    </>
  );

  return (
    <header className="sticky top-0 z-50 w-full bg-[hsl(215,60%,8%,0.9)] backdrop-blur-md border-b border-white/10 shadow-lg shadow-black/20">
      <div className="container mx-auto flex h-14 items-center">
        <div className="mr-4 hidden md:flex">
          <Link className="mr-6 flex items-center space-x-2 group" href="/">
            <Plane className="h-5 w-5 text-[hsl(200,80%,60%)] group-hover:rotate-12 transition-transform duration-300" />
            <span className="hidden font-bold sm:inline-block text-white">
              Bibek Dhungana
            </span>
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-between md:justify-end">
          <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
            <NavLinks />
            <Link
              href={portfolioUrl}
              target="_blank"
              className="bg-[hsl(213,80%,45%)] text-white px-4 py-2 rounded-lg hover:bg-[hsl(213,80%,55%)] transition-all duration-300 hover:shadow-[0_0_15px_rgba(59,130,246,0.3)]"
            >
              Portfolio
            </Link>
          </nav>
          <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                className="text-white hover:bg-white/10 focus:ring-0 md:hidden"
              >
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-full bg-[hsl(215,60%,8%)] border-r border-white/10">
              <nav className="flex flex-col space-y-4 mt-8">
                <NavLinks onClick={() => setIsMenuOpen(false)} />
                <Link
                  href={portfolioUrl}
                  target="_blank"
                  className="bg-[hsl(213,80%,45%)] text-white px-4 py-2 rounded-lg text-center"
                >
                  Portfolio
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;
