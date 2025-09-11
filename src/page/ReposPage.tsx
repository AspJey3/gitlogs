import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import RepositorioComponent from "../components/RepositorioComponent";
import RepositorioSkeleton from "../components/skeleton/RepositorioSkeleton";
import type { GitHubRepo } from "../interface/Repositorio";
import BackButton from "../components/BackButtonComponent";

export default function Repos() {
  const { username } = useParams<{ username: string }>();
  const [repositorio, setRepositorio] = useState<GitHubRepo[] | []>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (!username) return;
    const fetchRepos = async () => {
      const res = await fetch(
        `https://api.github.com/users/${username}/repos`,
        {
          headers: {
            Authorization: `Bearer ${import.meta.env.VITE_TOKEN_GITHUB}`,
          },
        }
      );

      const repos = await res.json();
  setRepositorio(repos);
  setLoading(false);
    };

    fetchRepos();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filteredRepos = repositorio.filter((repo) =>
    repo.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-5 bg-black min-h-screen w-full">
      <BackButton></BackButton>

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
        <div className="flex flex-col gap-4 max-w-4xl mx-auto">
          {filteredRepos.map((repo) => (
            <RepositorioComponent key={repo.name} repositorio={repo} />
          ))}
        </div>
      ) : (
        <div className="text-zinc-400 text-center">
          No hay repositorios que coincidan con "{search}"
        </div>
      )}
    </div>
  );
}
