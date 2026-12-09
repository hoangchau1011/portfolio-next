
import type { MetadataRoute } from "next";

import { site, canIndex } from "@/lib/site";

export default function robots():
    MetadataRoute.Robots {
    if (!canIndex) {
        return {
            rules: {
                userAgent: "*",
                disallow: "/",
            },
        };
    }

    return {
        rules: {
            userAgent: "*",
            allow: "/",
        },

        sitemap: `${site.url}/sitemap.xml`,
    };
}
