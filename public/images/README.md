This directory stores static image assets for the Next.js app.

Usage rules (Next.js public/):
- Any file placed under `public/` is served at the site root.
- Example: `public/images/logo.png` is available at `/images/logo.png`.
- You can reference these images with <img src="/images/..." /> or the Next.js Image component.

Example with next/image:

import Image from "next/image";

export default function Example() {
  return (
    <div>
      <Image src="/images/example.png" alt="Example" width={400} height={300} />
    </div>
  );
}

Notes:
- Keep image file sizes optimized.
- Prefer web-friendly formats (webp/avif/png/jpg).
- Use semantic file names and group by feature when appropriate.
