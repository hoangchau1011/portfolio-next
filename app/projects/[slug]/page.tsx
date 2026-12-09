
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
    ArrowLeft,
    ArrowRight,
    ArrowUpRight,
    Target,
    Layers,
    Workflow,
    BarChart3,
    Lightbulb,
    Code,
    ExternalLink,
} from "lucide-react";

import { projects } from "@/lib/projects";
import { projectDetails } from "@/lib/project-details";

import ProjectGallery from "@/components/project-gallery";
import InteractiveCard from "@/components/motion/interactive-card";
import MagneticButton from "@/components/motion/magnetic-button";

type Props = {
    params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
    return projects.map((project) => ({
        slug: project.slug,
    }));
}

export async function generateMetadata({
    params,
}: Props): Promise<Metadata> {
    const { slug } = await params;

    const project = projects.find(
        (item) => item.slug === slug
    );

    if (!project) {
        return {
            title: "Không tìm thấy dự án",
        };
    }

    return {
        title: project.title,
        description: project.description,
    };
}

const candyColors: Record<string, string> = {
    blue: "lavender",
    orange: "peach",
    green: "mint",
    purple: "lilac",
};

export default async function ProjectDetailPage({
    params,
}: Props) {
    const { slug } = await params;

    const project = projects.find(
        (item) => item.slug === slug
    );

    if (!project) notFound();

    const detail = projectDetails[slug];

    const candy =
        candyColors[project.color] || "lavender";

    const index = projects.findIndex(
        (item) => item.slug === slug
    );

    const nextProject =
        projects[(index + 1) % projects.length];

    return (
        <main
            className="portfolio-container candy-studio case-study"
            data-candy={candy}
        >
            <Link
                href="/projects"
                className="case-back-link"
            >
                <ArrowLeft size={17} />
                Quay lại danh sách dự án
            </Link>

            <section className="studio-glass case-hero">
                <span className="studio-eyebrow">
                    ✦ PROJECT CASE STUDY
                </span>

                <p className="case-category mt-4">
                    {project.category}
                </p>

                <h1 className="portfolio-title mt-3 text-3xl font-bold sm:text-4xl">
                    {project.title}
                </h1>

                <p className="portfolio-description mt-4 leading-relaxed">
                    {project.description}
                </p>

                <div className="case-tags">
                    {project.tags.map((tag) => (
                        <span key={tag} className="studio-badge">
                            {tag}
                        </span>
                    ))}
                </div>

                <div className="case-hero-actions">
                    {project.github && (
                        <MagneticButton strength={0.25}>
                            <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="portfolio-button"
                            >
                                <Code size={18} />
                                Source Code
                                <ArrowUpRight size={16} />
                            </a>
                        </MagneticButton>
                    )}

                    {detail?.demo && (
                        <MagneticButton strength={0.25}>
                            <a
                                href={detail.demo}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="portfolio-button-outline"
                            >
                                Live Demo
                                <ExternalLink size={17} />
                            </a>
                        </MagneticButton>
                    )}
                </div>

                <ProjectGallery
                    key={slug}
                    images={detail?.images ?? []}
                />
            </section>

            {project.details && (
                <section
                    data-reveal=""
                    className="studio-glass case-card"
                >
                    <h2 className="text-xl font-semibold">
                        Tổng quan dự án
                    </h2>

                    <div className="portfolio-description mt-4 whitespace-pre-line leading-relaxed">
                        {Array.isArray(project.details)
                            ? project.details.join("\n\n")
                            : project.details}
                    </div>
                </section>
            )}

            <section data-reveal="" className="case-grid">
                <InteractiveCard
                    candy="lavender"
                    className="studio-glass case-card"
                    tilt={3}
                >
                    <div className="studio-icon">
                        <Target size={25} />
                    </div>

                    <h2 className="mt-4 text-xl font-semibold">
                        Mục tiêu dự án
                    </h2>

                    <p className="portfolio-description mt-3 text-sm leading-relaxed">
                        {detail?.objective || project.description}
                    </p>
                </InteractiveCard>

                <InteractiveCard
                    candy="peach"
                    className="studio-glass case-card"
                    tilt={3}
                >
                    <div className="studio-icon">
                        <Layers size={25} />
                    </div>

                    <h2 className="mt-4 text-xl font-semibold">
                        Công nghệ sử dụng
                    </h2>

                    <div className="case-tags">
                        {project.tags.map((tag) => (
                            <span
                                key={tag}
                                className="studio-badge"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                </InteractiveCard>
            </section>

            {detail && (
                <>
                    <section
                        data-reveal=""
                        className="studio-glass case-card"
                    >
                        <div className="case-section-heading">
                            <div className="studio-icon">
                                <Workflow size={25} />
                            </div>

                            <div>
                                <span className="studio-eyebrow">
                                    PROCESS
                                </span>

                                <h2 className="mt-1 text-xl font-semibold">
                                    Quy trình thực hiện
                                </h2>
                            </div>
                        </div>

                        <ol className="case-timeline">
                            {detail.process.map((step, index) => (
                                <li
                                    key={step}
                                    className="case-timeline-item"
                                >
                                    <span className="case-step-number">
                                        {String(index + 1).padStart(2, "0")}
                                    </span>

                                    <p>{step}</p>
                                </li>
                            ))}
                        </ol>
                    </section>

                    <section
                        data-reveal=""
                        className="case-grid"
                    >
                        <InteractiveCard
                            candy="mint"
                            className="studio-glass case-card"
                            tilt={3}
                        >
                            <div className="studio-icon">
                                <BarChart3 size={25} />
                            </div>

                            <h2 className="mt-4 text-xl font-semibold">
                                Kết quả đạt được
                            </h2>

                            <ul className="case-result-list">
                                {detail.results.map((result) => (
                                    <li key={result}>{result}</li>
                                ))}
                            </ul>
                        </InteractiveCard>

                        <InteractiveCard
                            candy="pink"
                            className="studio-glass case-card"
                            tilt={3}
                        >
                            <div className="studio-icon">
                                <Lightbulb size={25} />
                            </div>

                            <h2 className="mt-4 text-xl font-semibold">
                                Kinh nghiệm rút ra
                            </h2>

                            <ul className="case-result-list">
                                {detail.lessons.map((lesson) => (
                                    <li key={lesson}>{lesson}</li>
                                ))}
                            </ul>
                        </InteractiveCard>
                    </section>
                </>
            )}

            {projects.length > 1 && (
                <Link
                    href={`/projects/${nextProject.slug}`}
                    className="studio-glass case-next-project"
                >
                    <div>
                        <span className="studio-eyebrow">
                            NEXT PROJECT
                        </span>

                        <h2 className="mt-2 text-lg font-semibold">
                            {nextProject.title}
                        </h2>
                    </div>

                    <div className="studio-icon">
                        <ArrowRight size={24} />
                    </div>
                </Link>
            )}
        </main>
    );
}
