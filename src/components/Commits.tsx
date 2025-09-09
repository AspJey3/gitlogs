import { useState } from "react";
import type { GitHubCommit } from "../App";


interface Props {
  data: GitHubCommit[];
}

export default function CommitsList({ data }: Props) {
  const [filterDate, setFilterDate] = useState("");

  // Filtrar por fecha (YYYY-MM-DD)
  const filtered = filterDate
    ? data.filter((commit) =>
        commit.commit.author.date.startsWith(filterDate)
      )
    : data;

  return (
    <div className="commits-container">
      {/* Campo de filtro */}
      <div className="filter-box">
        <input
          type="date"
          value={filterDate}
          onChange={(e) => setFilterDate(e.target.value)}
        />
        {filterDate && (
          <button onClick={() => setFilterDate("")}>Limpiar</button>
        )}
      </div>

      {/* Logs */}
      <ul className="commit-list">
        {filtered.map((commit) => (
          <li key={commit.sha} className="commit-item">
            <div className="commit-header">
              {commit.author && (
                <img
                  src={commit.author.avatar_url}
                  alt={commit.commit.author.name}
                  className="commit-avatar"
                />
              )}
              <span className="commit-author">
                {commit.commit.author.name}
              </span>
            </div>
            <p className="commit-message">{commit.commit.message}</p>
            <p className="commit-date-time">
              {new Date(commit.commit.author.date).toLocaleString()}
            </p>
            <a
              href={commit.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="commit-link"
            >
              Ver en GitHub
            </a>
          </li>
        ))}
      </ul>

      {filtered.length === 0 && (
        <p>No hay commits en esta fecha.</p>
      )}
    </div>
  );
}

