
"use client";

import { useMemo, useState } from "react";

import {
    Code,
    FolderCode,
    Star,
    GitFork,
    Search,
    SearchX,
    ArrowUpRight,
    ExternalLink,
    CalendarDays,
    X,
} from "lucide-react";

type Repository = {
    id: number;
    name: string;
    description: string | null;
    html_url: string;
    language: string | null;
    stargazers_count: number;
    forks_count: number;
    updated_at: string;
};

type Props = {
    repositories: Repository[];
    username: string;
};

const languageColors: Record<string, string> = {
    TypeScript: "#3178c6",
    JavaScript: "#d4b830",
    Python: "#3572a5",
    HTML: "#e34c26",
    CSS: "#563d7c",
    C: "#a8a8a8",
    "C++": "#f34b7d",
    Java: "#b07219",
    "Jupyter Notebook": "#da5b0b",
};

const tones = [
    "lavender",
    "pink",
    "peach",
    "mint",
    "lilac",
];

export default function GithubDashboard({
    repositories,
    username,
}: Props) {
    const [search, setSearch] = useState("");
    const [language, setLanguage] = useState("all");
    const [sort, setSort] = useState("updated");

    const languages = useMemo(
        () =>
            Array.from(
                new Set(
                    repositories
                        .map((repo) => repo.language)
                        .filter(
                            (item): item is string =>
                                Boolean(item)
                        )
                )
            ).sort((a, b) => a.localeCompare(b)),
        [repositories]
    );

    const filtered = useMemo(() => {
        const keyword = search.trim().toLowerCase();

        return repositories
            .filter((repo) => {
                const text =
                    `${repo.name} ${repo.description ?? ""}`
                        .toLowerCase();

                return (
                    text.includes(keyword) &&
                    (
                        language === "all" ||
                        repo.language === language
                    )
                );
            })
            .sort((a, b) => {
                if (sort === "stars") {
                    return b.stargazers_count -
                        a.stargazers_count;
                }

                if (sort === "forks") {
                    return b.forks_count - a.forks_count;
                }

                if (sort === "name") {
                    return a.name.localeCompare(b.name);
                }

                if (sort === "oldest") {
                    return Date.parse(a.updated_at) -
                        Date.parse(b.updated_at);
                }

                return Date.parse(b.updated_at) -
                    Date.parse(a.updated_at);
            });
    }, [repositories, search, language, sort]);

    const stats = [
        {
            label: "Repositories",
            value: repositories.length,
            icon: FolderCode,
        },
        {
            label: "Total Stars",
            value: repositories.reduce(
                (sum, repo) => sum + repo.stargazers_count,
                0
            ),
            icon: Star,
        },
        {
            label: "Total Forks",
            value: repositories.reduce(
                (sum, repo) => sum + repo.forks_count,
                0
            ),
            icon: GitFork,
        },
        {
            label: "Languages",
            value: languages.length,
            icon: Code,
        },
    ];

    const hasFilters =
        search !== "" ||
        language !== "all" ||
        sort !== "updated";

    function resetFilters() {
        setSearch("");
        setLanguage("all");
        setSort("updated");
    }

    function formatDate(value: string) {
        const date = new Date(value);

        return Number.isNaN(date.getTime())
            ? "Chưa xác định"
            : new Intl.DateTimeFormat("vi-VN", {
                day: "2-digit",
                month: "2-digit",
                year: "numeric",
                timeZone: "UTC",
            }).format(date);
    }

    return (
        <section id="github" className="github-dashboard">
            <div className="github-dashboard-header">
                <div>
                    <span className="studio-eyebrow">
                        ✦ OPEN SOURCE
                    </span>

                    <h2>GitHub Repositories</h2>

                    <p className="portfolio-description">
                        @{username}
                    </p>
                </div>

                <a
                    href={`https://github.com/${username}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="home-section-link"
                >
                    GitHub Profile
                    <ExternalLink size={16} />
                </a>
            </div>

            <div className="github-dashboard-statistics">
                {stats.map((item, index) => {
                    const Icon = item.icon;

                    return (
                        <article
                            key={item.label}
                            data-candy={tones[index]}
                            className="studio-glass github-stat-card"
                        >
                            <div className="studio-icon">
                                <Icon size={22} />
                            </div>

                            <strong>{item.value}</strong>
                            <span>{item.label}</span>
                        </article>
                    );
                })}
            </div>

            <div className="studio-glass github-dashboard-toolbar">
                <h3>Khám phá repository</h3>

                <div className="github-dashboard-controls">
                    <div className="github-search">
                        <Search size={18} />

                        <input
                            type="search"
                            placeholder="Tìm kiếm repository..."
                            aria-label="Tìm kiếm repository"
                            value={search}
                            onChange={(event) =>
                                setSearch(event.target.value)
                            }
                        />

                        {search && (
                            <button
                                type="button"
                                aria-label="Xóa từ khóa"
                                onClick={() => setSearch("")}
                            >
                                <X size={16} />
                            </button>
                        )}
                    </div>

                    <select
                        aria-label="Sắp xếp repository"
                        className="github-sort"
                        value={sort}
                        onChange={(event) =>
                            setSort(event.target.value)
                        }
                    >
                        <option value="updated">
                            Cập nhật gần nhất
                        </option>
                        <option value="oldest">
                            Cập nhật lâu nhất
                        </option>
                        <option value="stars">
                            Nhiều sao nhất
                        </option>
                        <option value="forks">
                            Nhiều fork nhất
                        </option>
                        <option value="name">
                            Tên A–Z
                        </option>
                    </select>
                </div>

                <div className="github-language-filters">
                    <button
                        type="button"
                        aria-pressed={language === "all"}
                        className="github-language-filter"
                        onClick={() => setLanguage("all")}
                    >
                        Tất cả ({repositories.length})
                    </button>

                    {languages.map((item) => (
                        <button
                            key={item}
                            type="button"
                            className="github-language-filter"
                            aria-pressed={language === item}
                            onClick={() =>
                                setLanguage(
                                    language === item ? "all" : item
                                )
                            }
                        >
                            <span
                                className="github-language-dot"
                                style={{
                                    backgroundColor:
                                        languageColors[item] ?? "#a78bca",
                                }}
                            />

                            {item} ({
                                repositories.filter(
                                    (repo) => repo.language === item
                                ).length
                            })
                        </button>
                    ))}
                </div>

                <div className="github-dashboard-summary">
                    <span aria-live="polite">
                        Hiển thị {filtered.length}/
                        {repositories.length} repositories
                    </span>

                    {hasFilters && (
                        <button
                            type="button"
                            className="final-small-button"
                            onClick={resetFilters}
                        >
                            <X size={14} />
                            Xóa bộ lọc
                        </button>
                    )}
                </div>
            </div>

            {filtered.length > 0 ? (
                <div className="github-dashboard-grid">
                    {filtered.map((repo) => (
                        <a
                            key={repo.id}
                            href={repo.html_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-candy={tones[repo.id % tones.length]}
                            className="studio-glass github-dashboard-repo"
                        >
                            <div className="github-repo-top">
                                <div className="studio-icon">
                                    <FolderCode size={24} />
                                </div>

                                <ArrowUpRight size={19} />
                            </div>

                            <h3>{repo.name}</h3>

                            <p className="portfolio-description">
                                {repo.description ||
                                    "Repository chưa có mô tả."}
                            </p>

                            <div className="github-repo-info">
                                {repo.language && (
                                    <span>
                                        <span
                                            className="github-language-dot"
                                            style={{
                                                backgroundColor:
                                                    languageColors[repo.language] ??
                                                    "#a78bca",
                                            }}
                                        />

                                        {repo.language}
                                    </span>
                                )}

                                <span>
                                    <Star size={14} />
                                    {repo.stargazers_count}
                                </span>

                                <span>
                                    <GitFork size={14} />
                                    {repo.forks_count}
                                </span>
                            </div>

                            <div className="github-repo-date">
                                <CalendarDays size={14} />
                                {formatDate(repo.updated_at)}
                            </div>
                        </a>
                    ))}
                </div>
            ) : (
                <div className="studio-glass github-dashboard-empty">
                    <SearchX size={34} />

                    <h3>Không tìm thấy repository</h3>

                    <p className="portfolio-description">
                        {repositories.length === 0
                            ? "Chưa có repository trong danh sách được tải."
                            : "Không có repository phù hợp với bộ lọc."}
                    </p>

                    {hasFilters && (
                        <button
                            type="button"
                            className="final-small-button"
                            onClick={resetFilters}
                        >
                            Xóa bộ lọc
                        </button>
                    )}
                </div>
            )}

            <p className="github-dashboard-note">
                Dữ liệu được tải từ GitHub API.
                Thống kê tính trên danh sách repository hiện có.
            </p>
        </section>
    );
}
