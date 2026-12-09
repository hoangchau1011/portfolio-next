
import Image from "next/image";
import Link from "next/link";

import {
    Monitor,
    Cpu,
    Wifi,
    Brain,
    CircuitBoard,
    FolderCode,
    Layers,
    Code,
    Mail,
    ArrowRight,
    ArrowUpRight,
} from "lucide-react";

import { projects } from "@/lib/projects";
import { projectDetails } from "@/lib/project-details";
import ProjectQuickView from "@/components/project-quick-view";

const areas = [
    {
        title: "Web Development",
        description: "Phát triển ứng dụng web và hệ thống quản lý dữ liệu.",
        icon: Monitor,
        candy: "lavender",
        tags: ["Next.js", "React", "TypeScript"],
    },
    {
        title: "Automation",
        description: "Lập trình và thiết kế hệ thống điều khiển tự động.",
        icon: Cpu,
        candy: "peach",
        tags: ["PLC", "Ladder Logic", "HMI"],
    },
    {
        title: "Internet of Things",
        description: "Thu thập dữ liệu và giám sát môi trường bằng cảm biến.",
        icon: Wifi,
        candy: "mint",
        tags: ["ESP32", "IoT", "Sensors"],
    },
    {
        title: "AI & Image Processing",
        description: "Ứng dụng học sâu trong xử lý và phân vùng hình ảnh.",
        icon: Brain,
        candy: "lilac",
        tags: ["Python", "PyTorch", "U-Net"],
    },
    {
        title: "Digital Electronics",
        description: "Thiết kế mạch điện tử và ứng dụng kỹ thuật logic số.",
        icon: CircuitBoard,
        candy: "pink",
        tags: ["IC số", "Digital Logic", "Circuit Design"],
    },
];

const tones: Record<string, string> = {
    blue: "lavender",
    orange: "peach",
    green: "mint",
    purple: "lilac",
};

export default function HomeOverview() {
    const statistics = [
        {
            value: projects.length,
            label: "Dự án nổi bật",
            icon: FolderCode,
            candy: "lavender",
            href: "/projects",
        },
        {
            value: new Set(
                projects.map((project) => project.category)
            ).size,
            label: "Lĩnh vực dự án",
            icon: Layers,
            candy: "peach",
            href: "/skills",
        },
        {
            value: "GitHub",
            label: "Khám phá mã nguồn",
            icon: Code,
            candy: "mint",
            href: "/projects#github",
        },
    ];

    return (
        <div className="home-overview">
            <section
                data-reveal=""
                className="home-stat-grid"
                aria-label="Tổng quan"
            >
                {statistics.map((item) => {
                    const Icon = item.icon;

                    return (
                        <Link
                            key={item.label}
                            href={item.href}
                            data-candy={item.candy}
                            className="studio-glass home-stat-card"
                        >
                            <div className="studio-icon">
                                <Icon size={22} />
                            </div>

                            <div>
                                <strong>{item.value}</strong>
                                <p>{item.label}</p>
                            </div>

                            <ArrowUpRight
                                size={16}
                                className="home-stat-arrow"
                            />
                        </Link>
                    );
                })}
            </section>

            <section
                data-reveal=""
                className="home-overview-section"
            >
                <div className="home-section-heading">
                    <div>
                        <span className="studio-eyebrow">
                            ✦ MY INTERESTS
                        </span>

                        <h2>Lĩnh vực mình quan tâm</h2>
                    </div>

                    <Link
                        href="/skills"
                        className="home-section-link"
                    >
                        Xem kỹ năng
                        <ArrowRight size={16} />
                    </Link>
                </div>

                <div className="home-area-grid">
                    {areas.map((area) => {
                        const Icon = area.icon;

                        return (
                            <article
                                key={area.title}
                                data-candy={area.candy}
                                className="studio-glass home-area-card"
                            >
                                <div className="studio-icon">
                                    <Icon size={25} />
                                </div>

                                <h3>{area.title}</h3>

                                <p className="portfolio-description">
                                    {area.description}
                                </p>

                                <div className="home-overview-tags">
                                    {area.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="studio-badge"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </article>
                        );
                    })}
                </div>
            </section>

            <section
                data-reveal=""
                className="home-overview-section"
            >
                <div className="home-section-heading">
                    <div>
                        <span className="studio-eyebrow">
                            ✦ SELECTED PROJECTS
                        </span>

                        <h2>Dự án nổi bật</h2>
                    </div>

                    <Link
                        href="/projects"
                        className="home-section-link"
                    >
                        Xem tất cả
                        <ArrowRight size={16} />
                    </Link>
                </div>

                <div className="home-featured-grid">
                    {projects.map((project) => {
                        const detail = projectDetails[project.slug];

                        const image = detail?.images.find(
                            (item) => Boolean(item.src)
                        );

                        const candy =
                            project.slug === "traffic-light-ic"
                                ? "pink"
                                : tones[project.color] ?? "lavender";

                        return (
                            <article
                                key={project.slug}
                                data-candy={candy}
                                className="studio-glass home-featured-card"
                            >
                                <Link
                                    href={`/projects/${project.slug}`}
                                    className="home-project-thumbnail"
                                    aria-label={`Xem ${project.title}`}
                                >
                                    {image?.src ? (
                                        <Image
                                            src={image.src}
                                            alt={image.alt}
                                            fill
                                            sizes="(max-width: 640px) 100vw, 450px"
                                            className="home-project-image"
                                        />
                                    ) : (
                                        <div className="home-project-placeholder">
                                            <FolderCode size={35} />
                                            <span>
                                                Hình ảnh sẽ được cập nhật sớm.
                                            </span>
                                        </div>
                                    )}

                                    <span className="home-project-arrow">
                                        <ArrowUpRight size={18} />
                                    </span>
                                </Link>

                                <div className="home-project-content">
                                    <span className="studio-eyebrow">
                                        {project.category}
                                    </span>

                                    <h3>{project.title}</h3>

                                    <p className="portfolio-description">
                                        {project.description}
                                    </p>

                                    <div className="home-overview-tags">
                                        {project.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="studio-badge"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="home-project-actions">
                                        <ProjectQuickView
                                            project={project}
                                            images={detail?.images ?? []}
                                        />

                                        <Link
                                            href={`/projects/${project.slug}`}
                                            className="studio-project-link"
                                        >
                                            Xem chi tiết
                                            <ArrowUpRight size={16} />
                                        </Link>
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </section>

            <section
                data-reveal=""
                data-candy="lilac"
                className="studio-glass home-connect"
            >
                <div className="studio-icon">
                    <Mail size={27} />
                </div>

                <span className="studio-eyebrow">
                    ✦ LET'S CONNECT
                </span>

                <h2>Kết nối cùng mình</h2>

                <p className="portfolio-description">
                    Cùng trao đổi kiến thức, khám phá công nghệ
                    và phát triển những ý tưởng mới.
                </p>

                <div className="home-connect-actions">
                    <Link
                        href="/contact"
                        className="portfolio-button"
                    >
                        <Mail size={17} />
                        Liên hệ
                    </Link>

                    <a
                        href="https://github.com/hoangchau1011"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="portfolio-button-outline"
                    >
                        <Code size={17} />
                        GitHub
                        <ArrowUpRight size={15} />
                    </a>
                </div>
            </section>
        </div>
    );
}
