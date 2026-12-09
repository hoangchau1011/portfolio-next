
import type { MetadataRoute } from "next";

import { projects } from "@/lib/projects";
import { site } from "@/lib/site";

export default function sitemap():
    MetadataRoute.Sitemap {
    const pages = [
        "",
        "/about",
        "/skills",
        "/projects",
        "/contact",
    ];

    return [
        ...pages.map((path) => ({
            url: `${site.url}${path}`,
            changeFrequency: "monthly" as const,
            priority: path === "" ? 1 : 0.8,
        })),

        ...projects.map((project) => ({
            url: `${site.url}/projects/${project.slug}`,
            changeFrequency: "monthly" as const,
            priority: 0.7,
        })),
    ];
}
