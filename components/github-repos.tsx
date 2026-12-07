
import {
    Code,
    Star,
    GitFork,
    ArrowUpRight,
    ExternalLink,
    FolderCode,
} from "lucide-react";

import {
    GITHUB_USERNAME,
    getGitHubRepositories,
    type GitHubRepository,
} from "@/lib/github";
import InteractiveCard from "@/components/motion/interactive-card";
const languageTones: Record<string, string> = {
    TypeScript: "lavender",
    JavaScript: "peach",
    Python: "mint",
    HTML: "rose",
    CSS: "pink",
    "C++": "lilac",
    C: "mint",
};

const githubUrl =
    `https://github.com/${GITHUB_USERNAME}`;

export default async function GithubRepos() {
    let repositories: GitHubRepository[] = [];
    let failed = false;

    try {
        repositories = await getGitHubRepositories();
    } catch {
        failed = true;
    }

    return (
        <section id="github" className="studio-github-section">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <div>
                    <span className="studio-eyebrow">
                        ✦ OPEN SOURCE
                    </span>

                    <h2 className="portfolio-title mt-3 text-3xl font-bold">
                        GitHub Repositories
                    </h2>

                    <p className="portfolio-description mt-3 text-sm">
                        Không gian lưu trữ và phát triển các dự án
                        mã nguồn của mình.
                    </p>
                </div>

                <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="portfolio-button-outline"
                >
                    Xem GitHub
                    <ExternalLink size={17} />
                </a>
            </div>

            <div className="studio-glass studio-github-profile">
                <div className="studio-icon">
                    <Code size={27} />
                </div>

                <div className="min-w-0 flex-1">
                    <h3 className="break-all font-semibold">
                        @{GITHUB_USERNAME}
                    </h3>

                    <p className="portfolio-description mt-1 text-sm">
                        Public repositories
                    </p>
                </div>

                {!failed && (
                    <div className="studio-github-count">
                        <strong>{repositories.length}</strong>
                        <span>Repositories</span>
                    </div>
                )}
            </div>

            {failed ? (
                <div className="studio-glass p-6 text-center">
                    <p className="portfolio-description">
                        Chưa thể tải dữ liệu GitHub lúc này.
                    </p>

                    <a
                        href={`${githubUrl}?tab=repositories`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="portfolio-button mt-4"
                    >
                        Xem trực tiếp trên GitHub
                        <ArrowUpRight size={17} />
                    </a>
                </div>
            ) : repositories.length === 0 ? (
                <div className="studio-glass p-6 text-center">
                    <p className="portfolio-description">
                        Chưa có repository công khai để hiển thị.
                    </p>
                </div>
            ) : (
                <div className="studio-github-grid">
                    {repositories.map((repo) => (
                        <InteractiveCard
                            key={repo.id}
                            href={repo.html_url}
                            candy={
                                languageTones[repo.language || ""] ||
                                "lilac"
                            }
                            className="studio-glass studio-github-card"
                            tilt={5}
                        >
                            <div className="flex items-center justify-between gap-3">
                                <div className="studio-icon">
                                    <FolderCode size={25} />
                                </div>

                                <ArrowUpRight
                                    size={20}
                                    className="studio-repo-arrow"
                                />
                            </div>

                            <h3 className="mt-4 break-all text-lg font-semibold">
                                {repo.name}
                            </h3>

                            <p className="portfolio-description mt-3 flex-1 break-words text-sm leading-relaxed">
                                {repo.description ||
                                    "Dự án được lưu trữ trên GitHub."}
                            </p>

                            <div className="studio-repo-meta">
                                <span className="studio-badge">
                                    {repo.language || "Other"}
                                </span>

                                <div className="flex items-center gap-3">
                                    <span className="studio-repo-stat">
                                        <Star size={15} />
                                        {repo.stargazers_count}
                                    </span>

                                    <span className="studio-repo-stat">
                                        <GitFork size={15} />
                                        {repo.forks_count}
                                    </span>
                                </div>
                            </div>

                            <p className="portfolio-description mt-4 text-xs">
                                Cập nhật:{" "}
                                {new Intl.DateTimeFormat("vi-VN", {
                                    timeZone: "Asia/Ho_Chi_Minh",
                                }).format(new Date(repo.updated_at))}
                            </p>
                        </InteractiveCard>
                    ))}
                </div>
            )}
        </section>
    );
}

export function GithubReposSkeleton() {
    return (
        <section className="studio-github-section" aria-busy="true">
            <h2 className="portfolio-title mb-6 text-3xl font-bold">
                GitHub Repositories
            </h2>

            <div className="studio-github-grid">
                {Array.from({ length: 6 }).map((_, index) => (
                    <div
                        key={index}
                        className="studio-glass studio-github-card"
                    >
                        <div className="studio-repo-skeleton h-11 w-11" />
                        <div className="studio-repo-skeleton mt-5 h-5 w-3/4" />
                        <div className="studio-repo-skeleton mt-4 h-4 w-full" />
                        <div className="studio-repo-skeleton mt-3 h-4 w-2/3" />
                        <div className="studio-repo-skeleton mt-6 h-6 w-1/3" />
                    </div>
                ))}
            </div>

            <p role="status" className="portfolio-description mt-4 text-sm">
                Đang tải repository...
            </p>
        </section>
    );
}
