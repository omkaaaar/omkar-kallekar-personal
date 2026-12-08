import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Omkar Kallekar | Software Engineer Portfolio",
    short_name: "Omkar Kallekar",
    description:
      "Portfolio of Omkar Kallekar, Associate Software Engineer specializing in React.js, TypeScript, JavaScript, and Node.js in Bengaluru, India.",
    start_url: "/",
    display: "standalone",
    background_color: "#fffffc",
    theme_color: "#7064e6",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}

