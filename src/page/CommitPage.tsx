import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import type { GitHubCommit } from "../interface/CommitsI";
import CommitsList from "../components/CommitComponent";
import ParetoChart from "../components/ParetoChart";
import BackButton from "../components/BackButtonComponent";
import type { GitHubBranch } from "../interface/GitHubBranchI";
import type { GitHubContributor } from "../interface/Contributors";
import ContributorsComponent from "../components/ContribuidoresComponent";

export default function CommitPage() {
  const { owner, repo } = useParams<{ owner: string; repo: string }>();

  const [commits, setCommits] = useState<GitHubCommit[]>([]);
  const [branchs, setBranchs] = useState<GitHubBranch[]>([]);
  const [selectedBranch, setSelectedBranch] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPareto, setShowPareto] = useState(false);

  // estado de paginación
  const [page, setPage] = useState(1);
  const perPage = 30;

  const [contributors, setContributors] = useState<GitHubContributor[]>([]);

  useEffect(() => {
    const fetchContributors = async () => {
      const res = await fetch(
        `https://api.github.com/repos/${owner}/${repo}/contributors?per_page=100`,
        {
          headers: {
            Authorization: `Bearer ${import.meta.env.VITE_TOKEN_GITHUB}`,
          },
        }
      );
      const data = await res.json();
      console.log(data)
      setContributors(data);
    };

    fetchContributors();
  }, [owner, repo]);


  useEffect(() => {
    const fetchBranches = async () => {
      const res = await fetch(
        `https://api.github.com/repos/${owner}/${repo}/branches`,
        {
          headers: {
            Authorization: `Bearer ${import.meta.env.VITE_TOKEN_GITHUB}`,
          },
        }
      );
      const data = await res.json();
      setBranchs(data);
      if (data.length > 0) setSelectedBranch(data[0].name); // inicializa la primera rama
    };
    fetchBranches();
  }, [owner, repo]);

  useEffect(() => {
    if (!selectedBranch) return;

    const fetchCommits = async () => {
      setLoading(true);
      const res = await fetch(
        `https://api.github.com/repos/${owner}/${repo}/commits?sha=${selectedBranch}&page=${page}&per_page=${perPage}`,
        {
          headers: {
            Authorization: `Bearer ${import.meta.env.VITE_TOKEN_GITHUB}`,
          },
        }
      );
      const data = await res.json();

      // si page === 1 resetea, sino concatena
      setCommits((prev) => (page === 1 ? data : [...prev, ...data]));
      setLoading(false);
    };
    fetchCommits();
  }, [selectedBranch, owner, repo, page]);

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedBranch(e.target.value);
    setPage(1); // resetea a la primera página cuando cambias de rama
  };

  const handlePareto = () => {
    setShowPareto((prev) => !prev);
  };

  return (
    <div className="min-h-screen bg-zinc-950 p-6">
      <BackButton />
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-zinc-900 rounded-lg border border-zinc-800">
              <svg
                className="w-6 h-6 text-zinc-400"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 0C4.477 0 0 4.484 0 10.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0110 4.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.942.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0020 10.017C20 4.484 15.522 0 10 0z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">
                Repository Commits
              </h1>
              <p className="text-zinc-400">{`${owner}/${repo}`} </p>
            </div>
          </div>

          <div className="flex items-center gap-4 mb-4">
            <h2 className="text-lg text-white">Ramas :</h2>
            <select
              value={selectedBranch}
              onChange={handleChange}
              name="branchs"
              id="branchs"
              className="bg-zinc-800 text-white px-2 py-1 outline-none rounded-lg w-96 border-zinc-700"
            >
              {branchs?.map((branch, index) => (
                <option key={index} value={branch.name}>
                  {branch.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-6 p-4 bg-zinc-900 border border-zinc-800 rounded-lg">
            <div className="flex items-center gap-2">
              <svg
                className="w-4 h-4 text-green-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span className="text-zinc-300 text-sm">
                {commits.length} commits
              </span>
            </div>
            <div className="flex items-center gap-2">
              <svg
                className="w-4 h-4 text-blue-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
              <span className="text-zinc-300 text-sm">{contributors.length} contributor</span>
            </div>
            <div className="flex items-center gap-2">
              <svg
                className="w-4 h-4 text-purple-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
                />
              </svg>
              <span className="text-zinc-300 text-sm">branch: {selectedBranch}</span>
            </div>
          </div>

          <div className="w-full grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 mt-4">
            {contributors.map((c) => (
              <ContributorsComponent key={c.login} contributors={c} />
            ))}
          </div>

        </div>
      </div>

      {loading && page === 1 ? (
        <p>Cargando commits...</p>
      ) : commits.length > 0 ? (
        <>
          <div className="space-y-4 overflow-y-auto h-96 max-w-4xl mx-auto">
            {commits.map((c) => (
              <CommitsList key={c.sha} commit={c} />
            ))}
          </div>
          <div className="mt-4 text-center">
            <button
              onClick={() => setPage((prev) => prev + 1)}
              className="px-6 py-3 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white rounded-lg border border-zinc-700 hover:border-zinc-600 transition-all duration-200"
              disabled={loading}
            >
              {loading ? "Cargando..." : "Load more commits"}
            </button>
          </div>
        </>
      ) : (
        <p>No hay commits en esta rama</p>
      )}

      <div className="mt-8 text-center">
        <button
          onClick={handlePareto}
          className="px-6 py-3 mb-8 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white rounded-lg border border-zinc-700 hover:border-zinc-600 transition-all duration-200 cursor-pointer"
        >
          {showPareto
            ? "Ocultar gráfico de Pareto"
            : "Generar gráfico de Pareto"}
        </button>
      </div>
      {showPareto && (
        <div className="mb-8 max-w-4xl mx-auto">
          <ParetoChart commits={commits} type="author" />
        </div>
      )}
    </div>

  );
}
