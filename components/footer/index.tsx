import { links, profile } from "@/assets/data/data";
import SocialLinks from "@/components/icons";

const external = [
  { label: "Design portfolio", href: links.designPortfolio },
  { label: "GrabCAD", href: links.grabcad },
];

const Footer = () => (
  <footer className="border-t border-line print:hidden">
    <div className="container-page flex flex-col items-center justify-between gap-4 py-8 text-sm text-muted sm:flex-row">
      <p>
        © {new Date().getFullYear()} {profile.name}
      </p>
      <ul className="flex gap-5">
        {external.map(({ label, href }) => (
          <li key={label}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
      <SocialLinks />
    </div>
  </footer>
);

export default Footer;
