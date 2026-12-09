
"use client";

import Link from "next/link";
import { useId, useRef, useState } from "react";

import {
    Eye,
    X,
    Code,
    ArrowUpRight,
    Layers,
} from "lucide-react";

import ProjectGallery from "@/components/project-gallery";
import type { ProjectImage } from "@/lib/project-details";

type QuickViewProps = {
    project: {
        slug: string;
        title: string;
        description: string;
        category: string;
        tags: readonly string[];
        github?: string | null;
    };
    images: ProjectImage[];
};

export default function ProjectQuickView({
    project,
    images,
}: QuickViewProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const [isOpen, setIsOpen] = useState(false);
    const titleId = useId();

    function openModal() {
        const dialog = dialogRef.current;

        if (!dialog || dialog.open) return;

        dialog.showModal();
        setIsOpen(true);
    }

    function closeModal() {
        dialogRef.current?.close();
    }

    return (
        <>
            <button
                type="button"
                className="studio-project-link project-quick-trigger"
                onClick={openModal}
                aria-haspopup="dialog"
            >
                <Eye size={17} />
                Xem nhanh
            </button>

            <dialog
                ref={dialogRef}
                className="project-quick-dialog"
                aria-labelledby={titleId}
                onClose={() => setIsOpen(false)}
                onClick={(event) => {
                    if (event.target === event.currentTarget) {
                        closeModal();
                    }
                }}
                onPointerMove={(event) =>
                    event.stopPropagation()
                }
            >
                <div className="project-quick-shell">
                    <header className="project-quick-header">
                        <div className="project-quick-heading">
                            <span className="studio-eyebrow">
                                ✦ PROJECT QUICK VIEW
                            </span>

                            <span className="project-quick-category">
                                {project.category}
                            </span>

                            <h2
                                id={titleId}
                                className="project-quick-title"
                            >
                                {project.title}
                            </h2>
                        </div>

                        <button
                            type="button"
                            className="project-quick-close"
                            onClick={closeModal}
                            aria-label="Đóng cửa sổ"
                        >
                            <X size={21} />
                        </button>
                    </header>

                    {isOpen && (
                        <div className="project-quick-body">
                            <ProjectGallery images={images} />

                            <section className="project-quick-section">
                                <h3>Giới thiệu dự án</h3>

                                <p className="portfolio-description">
                                    {project.description}
                                </p>
                            </section>

                            <section className="project-quick-section">
                                <div className="project-quick-section-heading">
                                    <Layers size={18} />
                                    <h3>Công nghệ sử dụng</h3>
                                </div>

                                <div className="project-quick-tags">
                                    {project.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="studio-badge"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </section>
                        </div>
                    )}

                    <footer className="project-quick-footer">
                        <Link
                            href={`/projects/${project.slug}`}
                            className="portfolio-button project-quick-action"
                            onClick={closeModal}
                        >
                            Xem chi tiết
                            <ArrowUpRight size={17} />
                        </Link>

                        {project.github && (
                            <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="portfolio-button-outline project-quick-action"
                            >
                                <Code size={17} />
                                GitHub
                            </a>
                        )}

                        <button
                            type="button"
                            className="project-quick-dismiss"
                            onClick={closeModal}
                        >
                            Đóng
                        </button>
                    </footer>
                </div>
            </dialog>
        </>
    );
}
