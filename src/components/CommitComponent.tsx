
import type { GitHubCommit } from "../interface/CommitsI";




export default function CommitsList({ commit }: {commit:GitHubCommit}) {

 const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("es-ES", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const getCommitMessagePreview = (message: string) => {
    const lines = message.split("\n")
    return lines[0].length > 60 ? lines[0].substring(0, 60) + "..." : lines[0]
  }

  const hasMultipleLines = (message: string) => {
    return message.split("\n").length > 1
  }

  return (
    <div className="bg-zinc-900 border cursor-pointer border-zinc-800 rounded-xl p-6 hover:border-zinc-700 transition-all duration-200 hover:shadow-lg hover:shadow-zinc-900/20">
      <div className="flex items-start gap-4">
        {/* Avatar */}
        <div className="flex-shrink-0">
          <img
            src={commit.author?.avatar_url || "/placeholder.svg?height=40&width=40"}
            alt={commit.author?.login || "Unknown"}
            className="w-10 h-10 rounded-full ring-2 ring-zinc-800"
          />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {/* Header */}
          <div className="flex items-center gap-2 mb-2">
            <span className="text-white font-medium">{commit.author?.login || commit.commit.author.name}</span>
            <span className="text-zinc-500">committed</span>
            <time className="text-zinc-400 text-sm">{formatDate(commit.commit.author.date)}</time>
          </div>

          {/* Commit Message */}
          <div className="mb-3">
            <p className="text-zinc-200 font-medium mb-1">{getCommitMessagePreview(commit.commit.message)}</p>
            {hasMultipleLines(commit.commit.message) && (
              <p className="text-zinc-400 text-sm">{commit.commit.message.split("\n").slice(1).join("\n").trim()}</p>
            )}
          </div>

          {/* Commit Info */}
          <div className="flex items-center gap-4 text-sm">
            {/* SHA */}
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-zinc-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14"
                />
              </svg>
              <code className="text-zinc-400 bg-zinc-800 px-2 py-1 rounded text-xs font-mono">
                {commit.sha.substring(0, 7)}
              </code>
            </div>

            {/* Verification */}
            {commit.commit.verification.verified && (
              <div className="flex items-center gap-1">
                <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="text-green-400 text-xs">Verified</span>
              </div>
            )}

            {/* Comments */}
            {commit.commit.comment_count > 0 && (
              <div className="flex items-center gap-1">
                <svg className="w-4 h-4 text-zinc-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                  />
                </svg>
                <span className="text-zinc-400 text-xs">{commit.commit.comment_count}</span>
              </div>
            )}

            {/* Parents (merge indicator) */}
            {commit.parents.length > 1 && (
              <div className="flex items-center gap-1">
                <svg className="w-4 h-4 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
                  />
                </svg>
                <span className="text-purple-400 text-xs">Merge</span>
              </div>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex-shrink-0">
          <a
            href={commit.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3 py-1.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white text-sm rounded-lg transition-colors duration-200"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M10 0C4.477 0 0 4.484 0 10.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0110 4.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.942.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0020 10.017C20 4.484 15.522 0 10 0z"
                clipRule="evenodd"
              />
            </svg>
            Ver commit
          </a>
        </div>
      </div>
    </div>
  )
}

