
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { projectDetails } from "@/lib/project-details";
import ProjectQuickView from "@/components/project-quick-view";
import {
    Monitor,
    Cpu,
    Wifi,
    Brain,
    FolderCode,
    ArrowUpRight,
    ExternalLink,
    Layers,
    Check,
    X,
    SearchX,
    CircuitBoard,
} from "lucide-react";

import { projects } from "@/lib/projects";

import InteractiveCard from "@/components/motion/interactive-card";

import GithubRepos, {
    GithubReposSkeleton,
} from "@/components/github-repos";

export const metadata: Metadata = {
    title: "Dự án",
    description:
        "Bộ sưu tập các dự án cá nhân về công nghệ, kỹ thuật và nghiên cứu.",
};

const projectStyles = {
    blue: {
        icon: Monitor,
        candy: "lavender",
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
    ).sort((a, b) => a.localeCompare(b, "vi"));

    const requestedTags = Array.isArray(tag)
        ? tag
        : tag
            ? [tag]
            : [];

    const selectedTags = Array.from(
        new Set(
            requestedTags.filter((item) =>
                allTags.includes(item)
            )
        )
    ).sort((a, b) => a.localeCompare(b, "vi"));

    const filters = ["all", ...allTags];

    const filteredProjects = projects.filter(
        (project) =>
            selectedTags.every((item) =>
                project.tags.includes(item)
            )
    );

    function getFilterHref(item: string) {
        if (item === "all") {
            return "/projects";
        }

        const nextTags = selectedTags.includes(item)
            ? selectedTags.filter((value) => value !== item)
            : [...selectedTags, item];

        const params = new URLSearchParams();

        nextTags
            .sort((a, b) => a.localeCompare(b, "vi"))
            .forEach((value) => {
                params.append("tag", value);
            });

        const query = params.toString();

        return query
            ? `/projects?${query}`
            : "/projects";
    }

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

                <p className="portfolio-description mt-3 text-sm">
                    Chọn một hoặc nhiều công nghệ để tìm
                    những dự án phù hợp.
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                    {filters.map((item) => {
                        const active =
                            item === "all"
                                ? selectedTags.length === 0
                                : selectedTags.includes(item);

                        return (
                            <Link
                                key={item}
                                href={getFilterHref(item)}
                                aria-current={
                                    active ? "true" : undefined
                                }
                                aria-label={
                                    item === "all"
                                        ? "Hiển thị tất cả dự án"
                                        : `${active ? "Bỏ chọn" : "Chọn"} ${item}`
                                }
                                className="studio-project-filter"
                                scroll={false}
                            >
                                {active && item !== "all" && (
                                    <Check size={14} />
                                )}

                                {item === "all" ? "Tất cả" : item}
                            </Link>
                        );
                    })}
                </div>

                {selectedTags.length > 0 && (
                    <div className="studio-filter-summary">
                        <span>
                            Đã chọn {selectedTags.length} công nghệ
                        </span>

                        <Link
                            href="/projects"
                            scroll={false}
                            className="studio-filter-clear"
                        >
                            <X size={15} />
                            Xóa bộ lọc
                        </Link>
                    </div>
                )}
            </section>

            <section
                key={JSON.stringify(selectedTags)}
                className="studio-project-grid"
                aria-label="Danh sách dự án"
            >
                {filteredProjects.map((project) => {
                    const style =
                        project.slug === "traffic-light-ic"
                            ? {
                                icon: CircuitBoard,
                                candy: "pink",
                            }
                            : projectStyles[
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
                                <div
                                    className="studio-project-decoration"
                                    aria-hidden="true"
                                >
                                    ✦
                                </div>

                                <div className="studio-icon">
                                    <Icon
                                        size={46}
                                        aria-hidden="true"
                                    />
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
                                    <Link
                                        href={`/projects/${project.slug}`}
                                    >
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
                                            href={getFilterHref(item)}
                                            scroll={false}
                                            aria-current={
                                                selectedTags.includes(item)
                                                    ? "true"
                                                    : undefined
                                            }
                                            className="studio-badge studio-project-tag"
                                        >
                                            {selectedTags.includes(item) && (
                                                <Check size={12} />
                                            )}

                                            {item}
                                        </Link>
                                    ))}
                                </div>


                                <div className="studio-project-actions">
                                    <ProjectQuickView
                                        project={project}
                                        images={
                                            projectDetails[project.slug]?.images ?? []
                                        }
                                    />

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
                <div className="studio-glass studio-project-empty">
                    <div className="studio-icon">
                        <SearchX size={30} />
                    </div>

                    <h2 className="mt-4 text-xl font-semibold">
                        Không tìm thấy dự án phù hợp
                    </h2>

                    <p className="portfolio-description mt-3 text-sm">
                        Không có dự án chứa tất cả công nghệ
                        đã chọn. Hãy thử bỏ bớt tag hoặc
                        xóa bộ lọc.
                    </p>

                    <Link
                        href="/projects"
                        scroll={false}
                        className="portfolio-button mt-5"
                    >
                        <X size={16} />
                        Xóa bộ lọc
                    </Link>
                </div>
            )}

            <Suspense fallback={<GithubReposSkeleton />}>
                <GithubRepos />
            </Suspense>
        </main>
    );
}
