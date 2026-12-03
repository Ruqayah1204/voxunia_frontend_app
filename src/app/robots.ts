import { MetadataRoute } from "next";



export default function robots(): MetadataRoute.Robots {
    const site = process.env.NEXT_PUBLIC_SITE_URL ?? "https://voxunia.vercel.app";
    return{
        rules: { userAgent: "*", allow: "/", disallow: ["/dashboard", "/groups", "/groups/*", "/session", "/session/*", "/join",] },
        sitemap: `${site}/sitemap.xml`,
    }
}