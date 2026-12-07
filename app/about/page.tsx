
import type { Metadata } from "next";
import Link from "next/link";

import {
    UserRound,
    GraduationCap,
    Award,
    Compass,
    Monitor,
    Cpu,
    Wifi,
    Brain,
    Sparkles,
    ArrowRight,
} from "lucide-react";

import { skillGroups } from "@/lib/skills";

export const metadata: Metadata = {
    title: "Giới thiệu",
    description:
        "Giới thiệu bản thân, học vấn, kỹ năng và định hướng phát triển.",
};

const fieldIcons = {
    web: Monitor,
    automation: Cpu,
    iot: Wifi,
    ai: Brain,
};

export default function AboutPage() {
    const fields = skillGroups.filter(
        (group) => group.id in fieldIcons
    );

    return (
        <main className="portfolio-container candy-studio py-10">
            <section className="studio-intro">
                <div>
                    <span className="studio-eyebrow">
                        ✦ MY STORY
                    </span>

                    <h1 className="portfolio-title mt-4 text-4xl font-bold sm:text-5xl">
                        Một chút về mình.
                    </h1>

                    <p className="portfolio-description mt-4 max-w-xl leading-relaxed">
                        Hành trình học tập, khám phá công nghệ
                        và biến những kiến thức thành các dự án
                        thực tế.
                    </p>
                </div>

                <div
                    className="studio-floating-object"
                    aria-hidden="true"
                >
                    <UserRound size={72} strokeWidth={1.2} />
                </div>
            </section>

            <section className="studio-about-grid">
                <article
                    data-candy="lavender"
                    className="studio-glass studio-about-card studio-about-profile"
                >
                    <div className="studio-icon">
                        <UserRound size={30} />
                    </div>

                    <span className="studio-object-label mt-5">
                        PERSONAL PROFILE
                    </span>

                    <h2 className="portfolio-name mt-3 text-3xl font-bold">
                        Nguyễn Hoàng Châu
                    </h2>

                    <p className="mt-3 font-medium">
                        Physics Student · HCMUS
                    </p>

                    <p className="portfolio-description mt-4 leading-relaxed">
                        Mình quan tâm đến lập trình, tự động hóa,
                        Internet of Things và trí tuệ nhân tạo.
                        Thông qua các dự án học tập, mình mong muốn
                        kết hợp kiến thức vật lý và công nghệ
                        để xây dựng những ứng dụng thực tế.
                    </p>

                    <div className="studio-badges">
                        {["Automation", "IoT", "AI", "Web Development"].map(
                            (item) => (
                                <span
                                    key={item}
                                    className="studio-badge"
                                >
                                    {item}
                                </span>
                            )
                        )}
                    </div>
                </article>

                <article
                    data-candy="pink"
                    className="studio-glass studio-about-card"
                >
                    <div className="studio-icon">
                        <GraduationCap size={28} />
                    </div>

                    <h2 className="mt-4 text-xl font-semibold">
                        Học vấn
                    </h2>

                    <p className="mt-3 font-medium">
                        Đại học Khoa học Tự nhiên
                    </p>

                    <p className="portfolio-description mt-2 text-sm">
                        Đại học Quốc gia TP. Hồ Chí Minh
                    </p>

                    <div className="studio-badges">
                        <span className="studio-badge">
                            Physics
                        </span>

                        <span className="studio-badge">
                            HCMUS
                        </span>
                    </div>
                </article>

                <article
                    data-candy="peach"
                    className="studio-glass studio-about-card"
                >
                    <div className="studio-icon">
                        <Award size={28} />
                    </div>

                    <h2 className="mt-4 text-xl font-semibold">
                        Chứng chỉ
                    </h2>

                    <p className="portfolio-title mt-3 text-4xl font-bold">
                        745
                    </p>

                    <p className="mt-2 font-medium">
                        TOEIC
                    </p>

                    <p className="portfolio-description mt-2 text-sm">
                        English Listening &amp; Reading
                    </p>
                </article>

                <article
                    data-candy="mint"
                    className="studio-glass studio-about-card studio-about-direction"
                >
                    <div className="flex flex-wrap items-center gap-4">
                        <div className="studio-icon">
                            <Compass size={28} />
                        </div>

                        <div>
                            <span className="studio-object-label">
                                FUTURE DIRECTION
                            </span>

                            <h2 className="mt-1 text-xl font-semibold">
                                Định hướng phát triển
                            </h2>
                        </div>
                    </div>

                    <p className="portfolio-description mt-5 leading-relaxed">
                        Tiếp tục phát triển kiến thức về hệ thống
                        điều khiển tự động, lập trình PLC, IoT,
                        phát triển website và ứng dụng AI
                        trong xử lý dữ liệu và hình ảnh.
                    </p>

                    <div className="studio-badges">
                        <span className="studio-badge">
                            Engineering
                        </span>

                        <span className="studio-badge">
                            Technology
                        </span>

                        <span className="studio-badge">
                            Continuous Learning
                        </span>
                    </div>
                </article>
            </section>

            <section className="mt-12">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                    <h2 className="portfolio-title text-2xl font-bold">
                        Lĩnh vực mình quan tâm
                    </h2>

                    <Link
                        href="/skills"
                        className="portfolio-button-outline"
                    >
                        Khám phá kỹ năng
                        <ArrowRight size={17} />
                    </Link>
                </div>

                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {fields.map((field) => {
                        const Icon =
                            fieldIcons[
                            field.id as keyof typeof fieldIcons
                            ];

                        return (
                            <article
                                key={field.id}
                                data-candy={field.color}
                                className="studio-glass studio-about-card"
                            >
                                <div className="studio-icon">
                                    <Icon size={26} />
                                </div>

                                <h3 className="mt-4 font-semibold">
                                    {field.title}
                                </h3>

                                <p className="portfolio-description mt-3 text-sm leading-relaxed">
                                    {field.description}
                                </p>

                                <div className="studio-badges">
                                    {field.skills.map((skill) => (
                                        <span
                                            key={skill}
                                            className="studio-badge"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </article>
                        );
                    })}
                </div>
            </section>

            <section className="studio-glass studio-about-cta">
                <div className="studio-icon">
                    <Sparkles size={28} />
                </div>

                <div className="flex-1">
                    <h2 className="text-xl font-semibold">
                        Cùng khám phá những điều mới.
                    </h2>

                    <p className="portfolio-description mt-2 text-sm">
                        Tìm hiểu thêm về những dự án mình đã thực hiện.
                    </p>
                </div>

                <Link
                    href="/projects"
                    className="portfolio-button"
                >
                    Xem dự án
                    <ArrowRight size={18} />
                </Link>

                <Link
                    href="/contact"
                    className="portfolio-button-outline"
                >
                    Liên hệ
                </Link>
            </section>
        </main>
    );
}
