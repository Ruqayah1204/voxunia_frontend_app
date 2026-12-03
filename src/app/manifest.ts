import type { MetadataRoute } from "next";


export default function manifest(): MetadataRoute.Manifest {
    return {
        name: "Voxunia",
        short_name: "Voxunia",
        description: "Live Q&A and voting for community meetups",
        start_url: "/",
        display: "standalone",
        background_color: "#fdf9f0",
        theme_color: "#d97706",
        icons: [
            { src: "/icons/icon-48.png", sizes: "48x48", type: "image/png" },
            { src: "/icons/icon-72.png", sizes: "72x72", type: "image/png" },
            { src: "/icons/icon-96.png", sizes: "96x96", type: "image/png" },
            { src: "/icons/icon-144.png", sizes: "144x144", type: "image/png" },
            { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
            { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
            { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable"},
        ], 
    };
}