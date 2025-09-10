// import { useEffect, useState } from "react";

import type { GitHubUser } from "../interface/GitHubUserI";

export default function UsernameComponent({ user }: { user: GitHubUser }) {



    return (
        <div className="flex flex-col lg:flex-row gap-8 items-start">
            <div className="flex-shrink-0">
                <div className="bg-zinc-950 border border-zinc-800/50 p-6 w-80 rounded-2xl shadow-2xl hover:shadow-zinc-900/20 transition-all duration-300 hover:border-zinc-700/50">
                    <div className="flex flex-col items-center text-center space-y-4">

                        <div className="relative">
                            <img
                                src={user.avatar_url || "/placeholder.svg"}
                                alt={user.login}
                                className="size-20 rounded-full ring-2 ring-zinc-800 hover:ring-zinc-700 transition-all duration-300"
                            />
                            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-zinc-950"></div>
                        </div>

                        {/* User Info */}
                        <div className="space-y-1">
                            <h3 className="text-lg font-semibold text-white">{user.name ?? "Sin nombre"}</h3>
                            <p className="text-sm text-zinc-400">@{user.login}</p>
                        </div>
                        
                        <div className="flex items-center gap-6 py-3">
                            <div className="flex items-center gap-2 text-zinc-300">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                                    />
                                </svg>
                                <span className="text-sm font-medium">{user.followers}</span>
                            </div>

                            <div className="flex items-center gap-2 text-zinc-300">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                                    />
                                </svg>
                                <span className="text-sm font-medium">{user.public_repos}</span>
                            </div>

                            {user.total_private_repos !== undefined && (
                                <div className="flex items-center gap-2 text-zinc-300">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                                        />
                                    </svg>
                                    <span className="text-sm font-medium">{user.total_private_repos}</span>
                                </div>
                            )}
                        </div>

                        {user.bio && <p className="text-xs text-zinc-400 leading-relaxed px-2">{user.bio}</p>}

                        <a
                            href={`https://github.com/${user.login}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white text-sm font-medium rounded-lg transition-colors duration-200 border border-zinc-700 hover:border-zinc-600"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                                />
                            </svg>
                            Ver perfil
                        </a>
                        
                        <a
                            href={`/repositorio/${user.login}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white text-sm font-medium rounded-lg transition-colors duration-200 border border-zinc-700 hover:border-zinc-600"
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
                </div>
            </div>

        </div>


    )
}