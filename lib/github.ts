
export const GITHUB_USERNAME = "hoangchau1011";

export type GitHubRepository = {
    id: number;
    name: string;
    description: string | null;
    html_url: string;
    language: string | null;
    stargazers_count: number;
    forks_count: number;
    updated_at: string;
    fork: boolean;
    private: boolean;
};

export async function getGitHubRepositories(): Promise<
    GitHubRepository[]
> {
    const response = await fetch(
        `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&direction=desc&per_page=100`,
        {
            headers: {
                Accept: "application/vnd.github+json",
            },
            next: {
                revalidate: 3600,
            },
            signal: AbortSignal.timeout(8000),
        }
    );

    if (!response.ok) {
        throw new Error("Không thể tải repository từ GitHub.");
    }

    const repositories: GitHubRepository[] =
        await response.json();

    return repositories.filter(
        (repo) => !repo.fork && !repo.private
    );
}
