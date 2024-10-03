"use client";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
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
          className={`transition-colors hover:text-foreground/80 ${
            activeSection === section
              ? "text-foreground font-semibold"
              : "text-foreground/60"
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
    <header className="sticky top-0 z-50 w-full shadow bg-gradient-to-r from-slate-300 to-gray-300 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-14 items-center">
        <div className="mr-4 hidden md:flex">
          <Link className="mr-6 flex items-center space-x-2" href="/">
            <span className="hidden font-bold sm:inline-block">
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
              className="bg-black text-white px-4 py-2 rounded-lg "
            >
              Portfolio
            </Link>
          </nav>
          <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                className=" text-base hover:bg-transparent focus:ring-0 md:hidden"
              >
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-full">
              <nav className="flex flex-col space-y-4">
                <NavLinks onClick={() => setIsMenuOpen(false)} />
                 <Link
                href={portfolioUrl}
                target="_blank"
                className="bg-black text-white px-4 py-2 rounded-lg my-2 mx-0"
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
