import type { GitHubContributor } from "../interface/Contributors";

export default function ContributorsComponent({ contributors }: { contributors: GitHubContributor }) {
    return (
        <div className="inline-flex items-center gap-2 bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 hover:border-zinc-700 hover:bg-zinc-800 transition-all duration-200 group">
            <div className="relative flex-shrink-0">
                <img
                    src={contributors.avatar_url || "/placeholder.svg"}
                    alt={contributors.login}
                    className="w-6 h-6 rounded-full"
                />
                {contributors.type === "Bot" && (
                    <div className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-blue-500 rounded-full border border-zinc-900"></div>
                )}
            </div>

            {/* User info */}
            <div className="flex flex-col min-w-0">
                <div className="flex items-center gap-1">
                    <a
                        href={contributors.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium text-white hover:text-blue-400 transition-colors truncate"
                    >
                        {contributors.login}
                    </a>
                    {contributors.site_admin && (
                        <svg className="w-3 h-3 text-amber-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                    )}
                </div>
                <span className="text-xs text-zinc-400">
                    {contributors.contributions} commit{contributors.contributions !== 1 ? "s" : ""}
                </span>
            </div>
        </div>

    )
}