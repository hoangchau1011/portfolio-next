
"use client";
import InteractiveCard from "@/components/motion/interactive-card";
import { useState } from "react";
import {
    Code,
    Monitor,
    Cpu,
    Wifi,
    Brain,
    Wrench,
    Search,
    Layers,
} from "lucide-react";

import { skillGroups } from "@/lib/skills";

const icons = {
    programming: Code,
    web: Monitor,
    automation: Cpu,
    iot: Wifi,
    ai: Brain,
    tools: Wrench,
};

export default function SkillsPanel() {
    const [category, setCategory] = useState("all");
    const [search, setSearch] = useState("");

    const filtered = skillGroups.filter((group) => {
        const matchesCategory =
            category === "all" || category === group.id;

        const matchesSearch = [
            group.title,
            group.description,
            ...group.skills,
        ]
            .join(" ")
            .toLowerCase()
            .includes(search.trim().toLowerCase());

        return matchesCategory && matchesSearch;
    });

    return (
        <div className="studio-skills-layout">
            <aside className="studio-glass studio-sidebar">
                <h2 className="text-lg font-semibold">
                    Khám phá kỹ năng
                </h2>

                <div className="studio-search">
                    <Search size={18} />

                    <input
                        type="search"
                        value={search}
                        onChange={(event) =>
                            setSearch(event.target.value)
                        }
                        placeholder="Tìm kỹ năng..."
                        aria-label="Tìm kiếm kỹ năng"
                    />
                </div>

                <div className="studio-categories">
                    <button
                        type="button"
                        className="studio-category"
                        aria-pressed={category === "all"}
                        onClick={() => setCategory("all")}
                    >
                        <Layers size={18} />
                        Tất cả kỹ năng
                    </button>

                    {skillGroups.map((group) => {
                        const Icon =
                            icons[group.id as keyof typeof icons];

                        return (
                            <button
                                key={group.id}
                                type="button"
                                className="studio-category"
                                aria-pressed={category === group.id}
                                onClick={() => setCategory(group.id)}
                            >
                                <Icon size={18} />
                                {group.title}
                            </button>
                        );
                    })}
                </div>

                <button
                    type="button"
                    className="studio-reset"
                    onClick={() => {
                        setSearch("");
                        setCategory("all");
                    }}
                >
                    ↻ Đặt lại bộ lọc
                </button>
            </aside>

            <div className="min-w-0">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <h2 className="text-xl font-semibold">
                        Bộ công cụ của mình
                    </h2>

                    <span
                        className="portfolio-description text-sm"
                        aria-live="polite"
                    >
                        {filtered.length} nhóm kỹ năng
                    </span>
                </div>

                <div className="studio-skills-grid">
                    {filtered.map((group) => {
                        const Icon =
                            icons[group.id as keyof typeof icons];

                        return (
                            <InteractiveCard
                                key={group.id}
                                candy={group.color}
                                className="studio-glass studio-skill-card"
                                tilt={4}
                            >
                                <div className="studio-icon">
                                    <Icon size={28} aria-hidden="true" />
                                </div>

                                <h3 className="mt-4 text-xl font-semibold">
                                    {group.title}
                                </h3>

                                <p className="portfolio-description mt-3 text-sm">
                                    {group.description}
                                </p>

                                <div className="studio-badges">
                                    {group.skills.map((skill) => (
                                        <span
                                            key={skill}
                                            className="studio-badge"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </InteractiveCard>
                        );
                    })}
                </div>

                {filtered.length === 0 && (
                    <div className="studio-glass p-8 text-center">
                        <Search size={30} className="mx-auto mb-4" />

                        <p>Không tìm thấy kỹ năng phù hợp.</p>

                        <button
                            type="button"
                            className="portfolio-button mt-4"
                            onClick={() => {
                                setCategory("all");
                                setSearch("");
                            }}
                        >
                            Xem tất cả kỹ năng
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
