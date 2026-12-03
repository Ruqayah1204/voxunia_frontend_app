import { MetadataRoute } from "next";


export default function sitemap(): MetadataRoute.Sitemap {
    const site = process.env.NEXT_PUBLIC_SITE_URL ?? "https://voxunia.vercel.app";
    return ["", "/login", "/signup", "/privacy", "/terms"].map((path) => ({
        url: `${site}${path}`,
        lastModified: new Date(),
    }))
}