import { contactLinks } from "@/assets/data/data";

const Footer = () => (
  <footer className="border-t bg-background ">
    <div className="container mx-auto flex flex-col items-center justify-between gap-4 py-10 md:h-12 md:flex-row md:py-0">
      <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
        <p className="text-center text-sm leading-loose md:text-left">
          © {new Date().getFullYear()} Bibek Dhungana. All rights reserved.
        </p>
      </div>
      <div className="flex gap-5 items-center my-2">
        {contactLinks.map((item, index) => (
          <a
            href={item.content}
            target="_blank"
            className="text-gray-700 flex gap-2 items-center justify-start"
            key={index}
          >
            <strong>{item.icon}</strong>
          </a>
        ))}
      </div>
    </div>
  </footer>
);

export default Footer;
