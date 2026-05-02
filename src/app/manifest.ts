import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "VetroLine — Gestão de Esquadrias",
    short_name: "VetroLine",
    description: "Sistema completo de gestão para vidraçarias e esquadrias",
    start_url: "/dashboard",
    display: "standalone",
    background_color: "#060910",
    theme_color: "#060910",
    orientation: "portrait",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
      {
        src: "/icon.svg",
        sizes: "192x192",
        type: "image/svg+xml",
        purpose: "maskable",
      },
    ],
  };
}
