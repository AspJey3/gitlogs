import { useEffect, useState } from 'react'
import './App.css'
import CommitsByDate from './components/Commits';

export interface GitHubCommit {
  sha: string;
  html_url: string;
  author: {
    login: string;
    avatar_url: string;
  } | null;
  commit: {
    author: {
      name: string;
      date: string; 
    };
    message: string;
  };
}


function App() {

   const [data, setData] = useState<GitHubCommit[]>();

  useEffect(() => {
    const getCommits = async () => {
      const res = await fetch("https://api.github.com/repos/AspJey3/reminder-management/commits");
      const commits: GitHubCommit[] = await res.json();
      setData(commits);
    };

    getCommits();
  }, []);

  if (!data) return <p>Cargando commits...</p>; 

  return <CommitsByDate data={data} />;

}

export default App
