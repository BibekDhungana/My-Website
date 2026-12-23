import { Mail } from "lucide-react";
import GoogleScholarIcon from "@/assets/GoogleScholarIcon";
import { links, profile } from "@/assets/data/data";

const brand = (path: string) =>
  function BrandIcon() {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden>
        <path d={path} />
      </svg>
    );
  };

const GitHubIcon = brand(
  "M12 1.5a10.5 10.5 0 0 0-3.32 20.46c.53.1.72-.23.72-.5v-1.78c-2.92.63-3.54-1.41-3.54-1.41-.48-1.21-1.17-1.53-1.17-1.53-.95-.65.07-.64.07-.64 1.05.07 1.61 1.08 1.61 1.08.94 1.6 2.45 1.14 3.05.87.09-.68.37-1.14.66-1.4-2.33-.27-4.78-1.17-4.78-5.19 0-1.15.41-2.08 1.08-2.82-.11-.27-.47-1.34.1-2.79 0 0 .88-.28 2.89 1.08a10 10 0 0 1 5.26 0c2-1.36 2.88-1.08 2.88-1.08.58 1.45.22 2.52.11 2.79.67.74 1.08 1.67 1.08 2.82 0 4.03-2.46 4.92-4.8 5.18.38.32.71.96.71 1.94v2.88c0 .28.19.61.73.5A10.5 10.5 0 0 0 12 1.5Z"
);

const LinkedInIcon = brand(
  "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.42v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.8 0 0 .77 0 1.73v20.54C0 23.23.8 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"
);

const ScholarIcon = () => (
  <span className="[&>svg]:h-6 [&>svg]:w-6" aria-hidden>
    <GoogleScholarIcon />
  </span>
);

const profiles = [
  { label: "Google Scholar", href: links.scholar, Icon: ScholarIcon },
  { label: "LinkedIn", href: links.linkedin, Icon: LinkedInIcon },
  { label: "GitHub", href: links.github, Icon: GitHubIcon },
  { label: "Email", href: `mailto:${profile.email}`, Icon: Mail },
];

const SocialLinks = () => (
  <ul className="flex items-center gap-2">
    {profiles.map(({ label, href, Icon }) => (
      <li key={label}>
        <a
          href={href}
          aria-label={label}
          title={label}
          {...(href.startsWith("http") && {
            target: "_blank",
            rel: "noopener noreferrer",
          })}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-line text-muted transition-colors hover:border-accent hover:text-accent"
        >
          <Icon />
        </a>
      </li>
    ))}
  </ul>
);

export default SocialLinks;
