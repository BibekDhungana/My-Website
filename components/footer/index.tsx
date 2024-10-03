import { Send } from "lucide-react";
import { Button } from "../ui/button";

const Footer = () => (
  <footer className="border-t bg-background ">
    <div className="container mx-auto flex flex-col items-center justify-between gap-4 py-10 md:h-12 md:flex-row md:py-0">
      <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
        <p className="text-center text-sm leading-loose md:text-left">
          © 2024 Bibek Dhungana. All rights reserved.
        </p>
      </div>
      <Button variant="outline" size="sm">
        <Send className="mr-2 h-4 w-4" />
        Contact Me
      </Button>
    </div>
  </footer>
);

export default Footer;
