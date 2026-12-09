
"use client";

import Image from "next/image";
import { useState } from "react";

import {
    ChevronLeft,
    ChevronRight,
    ImageIcon,
    Maximize2,
    Monitor,
    Code,
    Cpu,
    BarChart3,
    LayoutDashboard,
    Clock,
} from "lucide-react";

import type { ProjectImage } from "@/lib/project-details";

const galleryIcons = {
    monitor: Monitor,
    code: Code,
    model: Cpu,
    chart: BarChart3,
    dashboard: LayoutDashboard,
    image: ImageIcon,
};

function GalleryPlaceholder({
    image,
    thumbnail = false,
}: {
    image: ProjectImage;
    thumbnail?: boolean;
}) {
    const Icon = galleryIcons[image.icon ?? "image"];

    return (
        <div
            data-candy={image.tone ?? "lavender"}
            className={`case-placeholder ${thumbnail ? "case-placeholder-small" : ""
                }`}
        >
            <div className="case-placeholder-icon">
                <Icon
                    size={thumbnail ? 24 : 48}
                    strokeWidth={1.5}
                />
            </div>

            {!thumbnail && (
                <>
                    <h3 className="case-placeholder-title">
                        {image.alt}
                    </h3>

                    <p className="case-placeholder-description">
                        Hình ảnh sẽ được cập nhật sớm.
                    </p>

                    <span className="case-placeholder-status">
                        <Clock size={13} />
                        Coming soon
                    </span>
                </>
            )}
        </div>
    );
}

export default function ProjectGallery({
    images,
}: {
    images: ProjectImage[];
}) {
    const [active, setActive] = useState(0);

    const [failedImages, setFailedImages] =
        useState<string[]>([]);

    const items: ProjectImage[] =
        images.length > 0
            ? images
            : [
                {
                    alt: "Hình ảnh dự án",
                    icon: "image",
                    tone: "lavender",
                },
            ];

    function getImageSrc(image: ProjectImage) {
        return image.src &&
            !failedImages.includes(image.src)
            ? image.src
            : undefined;
    }

    function markFailed(src: string) {
        setFailedImages((previous) =>
            previous.includes(src)
                ? previous
                : [...previous, src]
        );
    }

    const currentIndex = Math.min(
        active,
        items.length - 1
    );

    const current = items[currentIndex];
    const currentSrc = getImageSrc(current);

    function changeImage(direction: number) {
        setActive(
            (currentIndex + direction + items.length) %
            items.length
        );
    }

    return (
        <div className="case-gallery">
            <div className="case-gallery-main">
                {currentSrc ? (
                    <Image
                        key={currentSrc}
                        src={currentSrc}
                        alt={current.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, 850px"
                        className="case-gallery-image"
                        onError={() => markFailed(currentSrc)}
                    />
                ) : (
                    <GalleryPlaceholder
                        key={currentIndex}
                        image={current}
                    />
                )}

                {items.length > 1 && (
                    <>
                        <button
                            type="button"
                            className="case-gallery-control previous"
                            onClick={() => changeImage(-1)}
                            aria-label="Ảnh trước"
                        >
                            <ChevronLeft size={22} />
                        </button>

                        <button
                            type="button"
                            className="case-gallery-control next"
                            onClick={() => changeImage(1)}
                            aria-label="Ảnh tiếp theo"
                        >
                            <ChevronRight size={22} />
                        </button>
                    </>
                )}

                {currentSrc && (
                    <a
                        href={currentSrc}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="case-gallery-expand"
                        aria-label="Mở ảnh kích thước đầy đủ"
                    >
                        <Maximize2 size={18} />
                    </a>
                )}
            </div>

            <div className="case-gallery-caption">
                <span aria-live="polite">
                    {current.alt}
                </span>

                <span>
                    {currentIndex + 1} / {items.length}
                </span>
            </div>

            {items.length > 1 && (
                <div className="case-gallery-thumbnails">
                    {items.map((image, index) => {
                        const src = getImageSrc(image);

                        return (
                            <button
                                key={`${image.alt}-${index}`}
                                type="button"
                                className={`case-thumbnail ${currentIndex === index
                                        ? "is-active"
                                        : ""
                                    }`}
                                aria-pressed={currentIndex === index}
                                aria-label={`Xem ${image.alt}${src ? "" : " - Sẽ cập nhật sớm"
                                    }`}
                                onClick={() => setActive(index)}
                            >
                                {src ? (
                                    <Image
                                        src={src}
                                        alt=""
                                        fill
                                        sizes="120px"
                                        className="object-cover"
                                        onError={() => markFailed(src)}
                                    />
                                ) : (
                                    <>
                                        <GalleryPlaceholder
                                            image={image}
                                            thumbnail
                                        />

                                        <span className="case-thumbnail-soon">
                                            Soon
                                        </span>
                                    </>
                                )}
                            </button>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
