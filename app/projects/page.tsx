import InteractiveCard from "@/components/motion/interactive-card";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import GithubRepos, {
    GithubReposSkeleton,
} from "@/components/github-repos";
import {
    Monitor,
    Cpu,
    Wifi,
    Brain,
    FolderCode,
    ArrowUpRight,
    ExternalLink,
    Layers,
} from "lucide-react";

import { projects } from "@/lib/projects";

export const metadata: Metadata = {
    title: "Dự án",
    description:
        "Bộ sưu tập các dự án cá nhân về công nghệ và nghiên cứu.",
};

const projectStyles = {
    blue: {
        icon: Monitor,
        candy: "pink",
    },
    orange: {
        icon: Cpu,
        candy: "peach",
    },
    green: {
        icon: Wifi,
        candy: "mint",
    },
    purple: {
        icon: Brain,
        candy: "lilac",
    },
};

type Props = {
    searchParams: Promise<{
        tag?: string | string[];
    }>;
};

export default async function ProjectsPage({
    searchParams,
}: Props) {
    const { tag } = await searchParams;

    const allTags = Array.from(
        new Set(projects.flatMap((project) => project.tags))
    );

    const selectedTag =
        typeof tag === "string" && allTags.includes(tag)
            ? tag
            : "all";

    const quickTags = ["Next.js", "PLC", "ESP32", "Python"].filter(
        (item) => allTags.includes(item)
    );

    const filters = Array.from(
        new Set([
            "all",
            ...quickTags,
            ...(selectedTag !== "all" ? [selectedTag] : []),
        ])
    );

    const filteredProjects =
        selectedTag === "all"
            ? projects
            : projects.filter((project) =>
                project.tags.includes(selectedTag)
            );

    return (
        <main className="portfolio-container candy-studio py-10">
            <section className="studio-intro">
                <div>
                    <span className="studio-eyebrow">
                        ✦ CREATIVE LAB
                    </span>

                    <h1 className="portfolio-title mt-4 text-4xl font-bold sm:text-5xl">
                        Những dự án của mình.
                    </h1>

                    <p className="portfolio-description mt-4 max-w-xl leading-relaxed">
                        Bộ sưu tập những dự án mình thực hiện
                        trong quá trình học tập, nghiên cứu
                        và khám phá công nghệ.
                    </p>
                </div>

                <div
                    className="studio-floating-object"
                    aria-hidden="true"
                >
                    <FolderCode size={72} strokeWidth={1.2} />
                </div>
            </section>

            <section className="studio-glass studio-project-toolbar">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                        <Layers size={22} />

                        <h2 className="font-semibold">
                            Khám phá dự án
                        </h2>
                    </div>

                    <span className="studio-eyebrow">
                        {filteredProjects.length}/{projects.length} PROJECTS
                    </span>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                    {filters.map((item) => (
                        <Link
                            key={item}
                            href={
                                item === "all"
                                    ? "/projects"
                                    : `/projects?tag=${encodeURIComponent(item)}`
                            }
                            aria-current={
                                selectedTag === item ? "true" : undefined
                            }
                            className="studio-project-filter"
                            scroll={false}
                        >
                            {item === "all" ? "Tất cả" : item}
                        </Link>
                    ))}
                </div>
            </section>

            <section
                key={selectedTag}
                className="studio-project-grid"
            >
                {filteredProjects.map((project) => {
                    const style =
                        projectStyles[
                        project.color as keyof typeof projectStyles
                        ] ?? projectStyles.blue;

                    const Icon = style.icon;

                    return (
                        <InteractiveCard
                            key={project.slug}
                            candy={style.candy}
                            className="studio-glass studio-project-card"
                            tilt={6}
                        >
                            <Link
                                href={`/projects/${project.slug}`}
                                className="studio-project-cover"
                                aria-label={`Xem ${project.title}`}
                            >
                                <div className="studio-project-decoration">
                                    ✦
                                </div>

                                <div className="studio-icon">
                                    <Icon size={46} aria-hidden="true" />
                                </div>

                                <span className="studio-project-arrow">
                                    <ArrowUpRight size={20} />
                                </span>
                            </Link>

                            <div className="studio-project-content">
                                <span className="studio-object-label">
                                    {project.category}
                                </span>

                                <h2 className="mt-3 text-xl font-semibold">
                                    <Link href={`/projects/${project.slug}`}>
                                        {project.title}
                                    </Link>
                                </h2>

                                <p className="portfolio-description mt-3 flex-1 text-sm leading-relaxed">
                                    {project.description}
                                </p>

                                <div className="studio-badges">
                                    {project.tags.map((item) => (
                                        <Link
                                            key={item}
                                            href={`/projects?tag=${encodeURIComponent(item)}`}
                                            scroll={false}
                                            className="studio-badge"
                                        >
                                            {item}
                                        </Link>
                                    ))}
                                </div>

                                <div className="studio-project-actions">
                                    <Link
                                        href={`/projects/${project.slug}`}
                                        className="studio-project-link"
                                    >
                                        Xem chi tiết
                                        <ArrowUpRight size={17} />
                                    </Link>

                                    {project.github && (
                                        <a
                                            href={project.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="studio-project-link"
                                        >
                                            GitHub
                                            <ExternalLink size={16} />
                                        </a>
                                    )}
                                </div>
                            </div>
                        </InteractiveCard>
                    );
                })}
            </section>

            {filteredProjects.length === 0 && (
                <div className="studio-glass mt-6 p-10 text-center">
                    <FolderCode
                        size={40}
                        className="mx-auto mb-4"
                    />

                    <h2 className="font-semibold">
                        Không tìm thấy dự án phù hợp
                    </h2>

                    <Link
                        href="/projects"
                        className="portfolio-button mt-5"
                    >
                        Xem tất cả dự án
                    </Link>
                </div>
            )}
            <Suspense fallback={<GithubReposSkeleton />}>
                <GithubRepos />
            </Suspense>
        </main>
    );
}
