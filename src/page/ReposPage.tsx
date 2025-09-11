import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import RepositorioComponent from "../components/RepositorioComponent";
import RepositorioSkeleton from "../components/skeleton/RepositorioSkeleton";
import type { GitHubRepo } from "../interface/Repositorio";
import BackButton from "../components/BackButtonComponent";

export default function Repos() {
  const { username } = useParams<{ username: string }>();
  const [repositorio, setRepositorio] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const fetchRepos = async (pageNum: number) => {
    if (!username) return;

    const res = await fetch(
      `https://api.github.com/users/${username}/repos?per_page=30&page=${pageNum}`,
      {
        headers: {
          Authorization: `Bearer ${import.meta.env.VITE_TOKEN_GITHUB}`,
        },
      }
    );

    const repos = await res.json();

    if (repos.length === 0) {
      setHasMore(false); // ya no hay más páginas
      return;
    }

    if (pageNum === 1) {
      setRepositorio(repos); // primera página → reemplazar
    } else {
      setRepositorio((prev) => [...prev, ...repos]); // siguientes → concatenar
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchRepos(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [username]);

  const handleLoadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchRepos(nextPage);
  };

  const filteredRepos = repositorio.filter((repo) =>
    repo.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-5 bg-black min-h-screen w-full">
      <BackButton />

      <h1 className="text-white text-center mb-5 text-2xl underline">
        Repositorio de {username}
      </h1>

      <p className="text-white text-center mb-5 text-2xl">
        Repositorio(s) {repositorio.length}
      </p>

      <div className="w-full flex items-center justify-center mb-5">
        <input
          type="text"
          placeholder="Buscar repositorio..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="px-3 py-2 border border-zinc-700 text-white bg-zinc-900 rounded-md text-sm focus:border-zinc-600 focus:ring-4 focus:ring-zinc-800 outline-none disabled:opacity-50"
        />
      </div>

      {loading ? (
        <div className="flex flex-col gap-4 max-w-4xl mx-auto">
          {Array.from({ length: 3 }).map((_, idx) => (
            <RepositorioSkeleton key={idx} />
          ))}
        </div>
      ) : filteredRepos.length > 0 ? (
        <>
          <div className="flex flex-col gap-4 max-w-4xl mx-auto">
            {filteredRepos.map((repo) => (
              <RepositorioComponent key={repo.id} repositorio={repo} />
            ))}
          </div>

          {hasMore && (
            <div className="mt-8 text-center">
              <button
                onClick={handleLoadMore}
                className="px-6 py-3 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white rounded-lg border border-zinc-700 hover:border-zinc-600 transition-all duration-200"
              >
                Load more repos
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="text-zinc-400 text-center">
          No hay repositorios que coincidan con "{search}"
        </div>
      )}
    </div>
  );
}
