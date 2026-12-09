
import { Code, ExternalLink, RefreshCw } from "lucide-react";

import { getGitHubRepositories } from "@/lib/github";
import GithubDashboard from "@/components/github-dashboard";

const username = "hoangchau1011";

export function GithubReposSkeleton() {
    return (
        <section
            id="github"
            className="github-dashboard"
            aria-busy="true"
        >
            <div className="github-dashboard-header">
                <div>
                    <span className="studio-eyebrow">
                        ✦ OPEN SOURCE
                    </span>

                    <h2>GitHub Repositories</h2>

                    <p className="portfolio-description">
                        Đang tải dữ liệu từ GitHub...
                    </p>
                </div>

                <Code size={25} />
            </div>

            <div className="github-dashboard-statistics">
                {Array.from({ length: 4 }, (_, index) => (
                    <div
                        key={index}
                        className="studio-glass github-stat-card"
                    >
                        <div className="final-skeleton h-9 w-9" />
                        <div className="final-skeleton h-7 w-12" />
                        <div className="final-skeleton h-3 w-20" />
                    </div>
                ))}
            </div>

            <div className="github-dashboard-grid">
                {Array.from({ length: 6 }, (_, index) => (
                    <div
                        key={index}
                        className="studio-glass github-dashboard-repo"
                    >
                        <div className="final-skeleton h-9 w-9" />
                        <div className="final-skeleton h-4 w-3/4" />
                        <div className="final-skeleton h-8 w-full" />
                    </div>
                ))}
            </div>
        </section>
    );
}

export default async function GithubRepos() {
    try {
        const repositories = await getGitHubRepositories();

        return (
            <GithubDashboard
                repositories={repositories}
                username={username}
            />
        );
    } catch {
        return (
            <section
                id="github"
                className="github-dashboard"
            >
                <div className="studio-glass github-dashboard-empty">
                    <RefreshCw size={30} />

                    <h2>GitHub Repositories</h2>

                    <p className="portfolio-description">
                        Chưa thể tải dữ liệu từ GitHub.
                        Vui lòng thử lại sau hoặc truy cập GitHub.
                    </p>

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
            </section>
        );
    }
}
