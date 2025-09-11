import { Chart, CategoryScale, LinearScale, BarElement, LineElement, PointElement, Legend, Tooltip } from 'chart.js';
import { Chart as ChartJS } from 'react-chartjs-2';
import type { GitHubCommit } from '../interface/CommitsI';
import { useMemo } from 'react';

Chart.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, Legend, Tooltip);

interface ParetoChartProps {
  commits: GitHubCommit[];
  type?: 'author' | 'date'; // 'author' por defecto
}

function getParetoDataByAuthor(commits: GitHubCommit[]) {
  const counts: Record<string, number> = {};
  for (const c of commits) {
    const author = c.commit.author?.name || 'Desconocido';
    counts[author] = (counts[author] || 0) + 1;
  }
  const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  const total = commits.length;
  let acc = 0;
  const labels: string[] = [];
  const data: number[] = [];
  const cumulative: number[] = [];
  for (const [author, count] of sorted) {
    labels.push(author);
    data.push(count);
    acc += count;
    cumulative.push(Number(((acc / total) * 100).toFixed(2)));
  }
  return { labels, data, cumulative };
}

function getParetoDataByDate(commits: GitHubCommit[], granularity: 'day' | 'month' = 'day') {
  const counts: Record<string, number> = {};
  for (const c of commits) {
    const date = new Date(c.commit.author.date);
    let key = '';
    if (granularity === 'day') {
      key = date.toISOString().slice(0, 10); // YYYY-MM-DD
    } else {
      key = date.toISOString().slice(0, 7); // YYYY-MM
    }
    counts[key] = (counts[key] || 0) + 1;
  }
  const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  const total = commits.length;
  let acc = 0;
  const labels: string[] = [];
  const data: number[] = [];
  const cumulative: number[] = [];
  for (const [date, count] of sorted) {
    labels.push(date);
    data.push(count);
    acc += count;
    cumulative.push(Number(((acc / total) * 100).toFixed(2)));
  }
  return { labels, data, cumulative };
}


export default function ParetoChart({ commits, type = 'author' }: ParetoChartProps) {
  const { labels, data, cumulative } = useMemo(() => {
    if (type === 'author') return getParetoDataByAuthor(commits);
    return getParetoDataByDate(commits, 'day');
  }, [commits, type]);

  const chartData = {
    labels,
    datasets: [
      {
        label: type === 'author' ? 'Commits por autor' : 'Commits por día',
        data,
        backgroundColor: 'rgba(59, 130, 246, 0.7)',
        borderRadius: 4,
        yAxisID: 'y',
        type: 'bar' as const,
      },
      {
        label: 'Porcentaje acumulado',
        data: cumulative,
        borderColor: 'rgba(251, 191, 36, 1)',
        backgroundColor: 'rgba(251, 191, 36, 0.2)',
        yAxisID: 'y1',
        type: 'line' as const,
        tension: 0.3,
        pointRadius: 2,
        fill: false,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: 'top' as const },
      tooltip: { mode: 'index' as const, intersect: false },
    },
    scales: {
      y: {
        beginAtZero: true,
        title: { display: true, text: type === 'author' ? 'Commits' : 'Commits por día' },
      },
      y1: {
        beginAtZero: true,
        position: 'right' as const,
        min: 0,
        max: 100,
        title: { display: true, text: 'Porcentaje acumulado (%)' },
        grid: { drawOnChartArea: false },
        ticks: {
          callback: function(value: number | string) {
            return value + '%';
          },
        },
      },
    },
  };

  return (
    <div className="bg-zinc-900 p-4 rounded-xl">
      <div className="mb-4 text-zinc-300 text-sm">
        El gráfico de Pareto muestra la distribución de commits {type === 'author' ? 'por autor' : 'por día'} en el repositorio. La barra representa la cantidad y la línea el porcentaje acumulado, ayudando a identificar los principales contribuyentes o periodos de mayor actividad.
      </div>
      <ChartJS type="bar" data={chartData} options={options} />
    </div>
  );
}
