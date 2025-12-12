import { useEffect, useState } from 'react';
import { useHotkeyHome } from '../../hooks/useHotkeyHome';
import { StatCard } from "./components/StatCard";
import { VisitLineChart } from "./components/VisitLineChart";
import { GridFabMenu } from '../../components/GridFabMenu';
import { database, ref, get, update, increment } from '../../config/firebase';
import "./StatsPage.css";

interface Stats {
  totalVisits: number | null;
  proteinShakes: number | null;
  iWasHere: number | null;
}

export interface VisitHistoryEntry {
  date: string;
  count: number;
}

export function StatsPage() {
  useHotkeyHome();

  const [stats, setStats] = useState<Stats>({
    totalVisits: null,
    proteinShakes: null,
    iWasHere: null
  });

  const [history, setHistory] = useState<VisitHistoryEntry[]>([]);
  const [loading, setLoading] = useState(true);

  const handleIWasHere = async () => {
    try {
      const totalsRef = ref(database, "stats/totals");
      await update(totalsRef, { iWasHere: increment(1) });

      const totalsSnap = await get(totalsRef);
      if (totalsSnap.exists()) {
        const data = totalsSnap.val();
        setStats(prev => ({
          ...prev,
          iWasHere: data.iWasHere
        }));
      }
    } catch (error) {
      console.error("Failed to update iWasHere:", error);
    }
  };

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const totalsRef = ref(database, "stats/totals");
        const historyRef = ref(database, "stats/visitHistory");
        const today = new Date().toISOString().slice(0, 10);

        await update(totalsRef, { totalVisits: increment(1) });
        await update(historyRef, { [today]: increment(1) });

        const totalsSnap = await get(totalsRef);
        if (totalsSnap.exists()) {
          const data = totalsSnap.val();
          setStats({
            totalVisits: data.totalVisits,
            proteinShakes: data.proteinShakes,
            iWasHere: data.iWasHere
          });
        }

        const historySnap = await get(historyRef);
        if (historySnap.exists()) {
          const visitHistory = historySnap.val();

          const formattedVisitHistory = Object.entries(visitHistory).map(
            ([date, count]) => ({
              date,
              count: Number(count)
            })
          );

          formattedVisitHistory.sort(
            (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
          );

          setHistory(formattedVisitHistory);
        }
      } catch (err) {
        console.error("Failed to fetch stats:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="spinner-container">
        <div className="spinner" />
      </div>
    );
  }

  const statCardArray = [
    { key: "totalVisits", label: "Total Visits", delay: 0.16 },
    { key: "proteinShakes", label: "Dev Protein Shakes", delay: 0.24 },
    { key: "iWasHere", label: "I Was Here", delay: 0.32, onClick: handleIWasHere }
  ];

  return (
    <div>
      <title>Statistics</title>

      <GridFabMenu />

      <div className="stats-container">
        <div className="stat-totals-container">
          {statCardArray.map(({ key, label, delay, onClick }) => (
            <StatCard
              key={key}
              statKey={key as keyof Stats}
              label={label}
              delay={delay}
              onClick={onClick}
              stats={stats}
            />
          ))}
        </div>

        <VisitLineChart history={history} />
      </div>
    </div>
  );
}