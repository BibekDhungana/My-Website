"use client";

import Link from "next/link";

/**
 * A Link that scrolls to its target even when the URL already has that hash,
 * which the Next.js router otherwise ignores.
 */
const HashLink = ({ onClick, ...props }: React.ComponentProps<typeof Link>) => (
  <Link
    {...props}
    onClick={(event) => {
      onClick?.(event);
      const { pathname, hash } = event.currentTarget;
      if (hash && pathname === location.pathname && hash === location.hash) {
        document.getElementById(hash.slice(1))?.scrollIntoView();
      }
    }}
  />
);

export default HashLink;
