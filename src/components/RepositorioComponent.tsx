import type { GitHubRepo } from "../interface/Repositorio";

export default function RepositorioComponent({ repositorio }: { repositorio: GitHubRepo }) {
    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString("es-ES", {
            year: "numeric",
            month: "short",
            day: "numeric",
        })
    }

    const getLanguageColor = (language: string | null) => {
        const colors: { [key: string]: string } = {
            JavaScript: "bg-yellow-500",
            TypeScript: "bg-blue-500",
            Python: "bg-green-500",
            Java: "bg-orange-500",
            "C++": "bg-pink-500",
            "C#": "bg-purple-500",
            PHP: "bg-indigo-500",
            Ruby: "bg-red-500",
            Go: "bg-cyan-500",
            Rust: "bg-orange-600",
        }
        return colors[language || ""] || "bg-gray-500"
    }

    return (
        <div className="bg-zinc-900 border cursor-pointer border-zinc-800 rounded-xl p-6 hover:border-zinc-700 transition-all duration-200 hover:shadow-lg hover:shadow-zinc-900/20 group">
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                    {/* Repository Icon */}
                    <div className="p-2 bg-zinc-800 rounded-lg group-hover:bg-zinc-700 transition-colors">
                        <svg className="w-5 h-5 text-zinc-400" fill="currentColor" viewBox="0 0 20 20">
                            <path
                                fillRule="evenodd"
                                d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zm0 4a1 1 0 011-1h12a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1V8zm2 2a1 1 0 000 2h.01a1 1 0 100-2H5zm3 0a1 1 0 000 2h3a1 1 0 100-2H8z"
                                clipRule="evenodd"
                            />
                        </svg>
                    </div>

                    <div>
                        <div className="flex items-center gap-2">
                            <h3 className="text-lg font-semibold text-white group-hover:text-blue-400 transition-colors">
                                {repositorio.name}
                            </h3>

                            {/* Privacy Badge */}
                            <span
                                className={`px-2 py-1 text-xs rounded-full border ${repositorio.private
                                        ? "bg-amber-500/10 text-amber-400 border-amber-500/20"
                                        : "bg-green-500/10 text-green-400 border-green-500/20"
                                    }`}
                            >
                                {repositorio.private ? "Privado" : "Público"}
                            </span>

                            {/* Fork Badge */}
                            {repositorio.fork && (
                                <span className="px-2 py-1 text-xs rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                                    Fork
                                </span>
                            )}

                            {/* Archived Badge */}
                            {repositorio.archived && (
                                <span className="px-2 py-1 text-xs rounded-full bg-gray-500/10 text-gray-400 border border-gray-500/20">
                                    Archivado
                                </span>
                            )}
                        </div>

                        <p className="text-sm text-zinc-400 mt-1 line-clamp-2">
                            {repositorio.description || "Sin descripción disponible"}
                        </p>
                    </div>
                </div>

                {/* External Link */}
                <a
                    href={repositorio.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg transition-all"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                        />
                    </svg>
                </a>
            </div>

            {/* Topics */}
            {repositorio.topics && repositorio.topics.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                    {repositorio.topics.slice(0, 3).map((topic) => (
                        <span
                            key={topic}
                            className="px-2 py-1 text-xs bg-zinc-800 text-zinc-300 rounded-md hover:bg-zinc-700 transition-colors"
                        >
                            {topic}
                        </span>
                    ))}
                    {repositorio.topics.length > 3 && (
                        <span className="px-2 py-1 text-xs text-zinc-500">+{repositorio.topics.length - 3} más</span>
                    )}
                </div>
            )}

            {/* Stats */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    {/* Language */}
                    {repositorio.language && (
                        <div className="flex items-center gap-2">
                            <div className={`w-3 h-3 rounded-full ${getLanguageColor(repositorio.language)}`}></div>
                            <span className="text-sm text-zinc-400">{repositorio.language}</span>
                        </div>
                    )}

                    {/* Stars */}
                    <div className="flex items-center gap-1">
                        <svg className="w-4 h-4 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        <span className="text-sm text-zinc-400">{repositorio.stargazers_count}</span>
                    </div>

                    {/* Forks */}
                    <div className="flex items-center gap-1">
                        <svg className="w-4 h-4 text-zinc-400" fill="currentColor" viewBox="0 0 20 20">
                            <path
                                fillRule="evenodd"
                                d="M7.707 3.293a1 1 0 010 1.414L5.414 7H11a7 7 0 017 7v2a1 1 0 11-2 0v-2a5 5 0 00-5-5H5.414l2.293 2.293a1 1 0 11-1.414 1.414L2.586 7l3.707-3.707a1 1 0 011.414 0z"
                                clipRule="evenodd"
                            />
                        </svg>
                        <span className="text-sm text-zinc-400">{repositorio.forks_count}</span>
                    </div>

                    {/* Issues */}
                    {repositorio.open_issues_count > 0 && (
                        <div className="flex items-center gap-1">
                            <svg className="w-4 h-4 text-red-400" fill="currentColor" viewBox="0 0 20 20">
                                <path
                                    fillRule="evenodd"
                                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                                    clipRule="evenodd"
                                />
                            </svg>
                            <span className="text-sm text-zinc-400">{repositorio.open_issues_count}</span>
                        </div>
                    )}
                </div>

                {/* Updated Date */}
                <span className="text-xs text-zinc-500">Actualizado {formatDate(repositorio.updated_at)}</span>
            </div>
            <a
                href={`/repositorio/${repositorio.owner?.login}/${repositorio.name}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-40 mt-5 items-center gap-2 px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white text-sm font-medium rounded-lg transition-colors duration-200 border border-zinc-700 hover:border-zinc-600"
            >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                    />
                </svg>
                Ver repositorios
            </a>
        </div>
    )

}