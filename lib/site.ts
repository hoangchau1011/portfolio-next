
const configuredUrl =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (
        process.env.VERCEL_PROJECT_PRODUCTION_URL
            ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
            : "http://localhost:3000"
    );

const siteUrl = new URL(configuredUrl);

export const site = {
    name: "Personal Portfolio",
    author: "Nguyễn Hoàng Châu",

    description:
        "Portfolio cá nhân giới thiệu kỹ năng và các dự án về lập trình, tự động hóa, IoT, điện tử số và trí tuệ nhân tạo.",

    url: siteUrl.origin,

    github: "https://github.com/hoangchau1011",
};

export const canIndex =
    siteUrl.protocol === "https:" &&
    siteUrl.hostname !== "localhost" &&
    process.env.VERCEL_ENV !== "preview";
