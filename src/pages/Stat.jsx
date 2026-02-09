import { useEffect, useState } from "react";
import { getStats, getStatsByTopics } from "../api/stats";

// 🔹 Recharts imports
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const Stats = () => {
  const [stats, setStats] = useState(null);
  const [statsByTopic, setStatsByTopic] = useState([]);
  const [error, setError] = useState(null);

  // declare loader as function so useEffect can call it
  async function loadAllStats() {
    try {
      const summary = await getStats();
      const topics = await getStatsByTopics();
      setStats(summary);
      setStatsByTopic(topics);
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    const run = async () => {
      await loadAllStats();
    };
    run();
  }, []);

  // 🔹 Data for pie chart (resolved vs unresolved)
  const resolutionChartData = stats
    ? [
        { name: "Resolved", value: stats.resolved_doubts },
        { name: "Unresolved", value: stats.unresolved_doubts },
      ]
    : [];

  return (
    <div className="card">
      <h2>Statistics</h2>

      {error && <p style={{ color: "#ffb4b4" }}>{error}</p>}

      {stats && (
        <div className="stats-grid">
          <div className="stat-card">
            <div className="muted">Total doubts</div>
            <div style={{ fontSize: 22, fontWeight: 700 }}>{stats.total_doubts}</div>
          </div>
          <div className="stat-card">
            <div className="muted">Resolved</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: '#7ed587' }}>{stats.resolved_doubts}</div>
          </div>
          <div className="stat-card">
            <div className="muted">Unresolved</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: '#ff8b8b' }}>{stats.unresolved_doubts}</div>
          </div>
        </div>
      )}

      <div className="grid" style={{ marginTop: 12 }}>
        <section className="card">
          <h3>Resolution Status</h3>
          {stats && (
            <div style={{ width: '100%', height: 320 }}>
              <ResponsiveContainer width="100%" height={320}>
                <PieChart>
                  <Pie
                    data={resolutionChartData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    label
                  >
                    <Cell fill="#82ca9d" />
                    <Cell fill="#ff7f7f" />
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </section>

        <aside className="panel card">
          <h3>Topic-wise Doubts</h3>
          <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={statsByTopic}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="topic" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="count" fill="#8884d8" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Stats;
