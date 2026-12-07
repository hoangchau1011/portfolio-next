
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
    Monitor,
    Cpu,
    Wifi,
    Brain,
    ArrowLeft,
    ExternalLink,
} from "lucide-react";

import { getProject } from "@/lib/projects";

const projectStyles = {
    blue: {
        icon: Monitor,
        className:
            "bg-blue-100 text-blue-600 dark:bg-blue-950/50 dark:text-blue-400",
    },
    orange: {
        icon: Cpu,
        className:
            "bg-orange-100 text-orange-600 dark:bg-orange-950/50 dark:text-orange-400",
    },
    green: {
        icon: Wifi,
        className:
            "bg-green-100 text-green-600 dark:bg-green-950/50 dark:text-green-400",
    },
    purple: {
        icon: Brain,
        className:
            "bg-purple-100 text-purple-600 dark:bg-purple-950/50 dark:text-purple-400",
    },
};

type Props = {
    params: Promise<{ slug: string }>;
};

export async function generateMetadata({
    params,
}: Props): Promise<Metadata> {
    const { slug } = await params;
    const project = getProject(slug);

    return {
        title: project?.title ?? "Không tìm thấy dự án",
        description: project?.description,
    };
}

export default async function ProjectDetail({
    params,
}: Props) {
    const { slug } = await params;
    const project = getProject(slug);

    if (!project) {
        notFound();
    }

    const style =
        projectStyles[
        project.color as keyof typeof projectStyles
        ] ?? projectStyles.blue;

    const Icon = style.icon;

    return (
        <main className="portfolio-container py-10">

            {/* Quay lại */}
            <Link
                href="/projects"
                className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-[color:var(--portfolio-accent)] hover:underline"
            >
                <ArrowLeft size={18} />
                Quay lại dự án
            </Link>

            {/* Icon và lĩnh vực */}
            <div
                className={`flex h-48 flex-col items-center justify-center gap-3 rounded-2xl ${style.className}`}
            >
                <Icon size={64} aria-hidden="true" />

                <p className="font-medium">
                    {project.category}
                </p>
            </div>

            {/* Tiêu đề */}
            <section className="mt-6">
                <h1 className="text-3xl font-bold sm:text-4xl">
                    {project.title}
                </h1>

                <p className="portfolio-description mt-3">
                    {project.description}
                </p>
            </section>

            {/* Nội dung dự án */}
            <section className="mt-6 grid gap-5 md:grid-cols-2">

                <article className="portfolio-card">
                    <h2 className="text-xl font-semibold">
                        Giới thiệu dự án
                    </h2>

                    <p className="portfolio-description mt-4">
                        {project.details}
                    </p>
                </article>

                <article className="portfolio-card">
                    <h2 className="text-xl font-semibold">
                        Công nghệ sử dụng
                    </h2>

                    <div className="mt-4 flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                            <span
                                key={tag}
                                className="portfolio-tag"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                </article>

            </section>

            {/* Mã nguồn */}
            {project.github && (
                <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="portfolio-button mt-6"
                >
                    Xem mã nguồn GitHub
                    <ExternalLink size={18} />
                </a>
            )}

        </main>
    );
}
