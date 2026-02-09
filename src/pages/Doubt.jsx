import React, { useEffect } from 'react'

import { Link } from "react-router-dom";

import {
  fetchDoubts,
  createDoubt,
  resolveDoubt,
} from "../api/doubts";


const Doubt = () => {
  const [doubts, setDoubts] = React.useState([]);
  const [title, setTitle] = React.useState("");
  const [description, setDescription] = React.useState("");
  const [topic, setTopic] = React.useState("");
  const [error, setError] = React.useState("");

  // loadDoubts declared as a function so it can be referenced from useEffect
  async function loadDoubts() {
    try {
      const data = await fetchDoubts();
      setDoubts(data);
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    // call loader via an async wrapper to avoid sync setState in effect
    const run = async () => {
      await loadDoubts();
    };
    run();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      await createDoubt({ title, description, topic });
      setTitle("");
      setDescription("");
      setTopic("");
      loadDoubts(); // refresh list
    } catch (err) {
      setError(err.message);
    }
  };

  const handleResolve = async (id) => {
    try {
      await resolveDoubt(id);
      loadDoubts();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="grid">
      <section className="card">
        <h2>My Doubts</h2>

        <div style={{ marginBottom: 12 }}>
          <Link to="/stats">See Stats</Link>
        </div>

        {error && <p style={{ color: "#ffb4b4" }}>{error}</p>}

        <form onSubmit={handleCreate} className="panel">
          <input
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <input
            placeholder="Topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          />

          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button type="submit" className="btn">Create Doubt</button>
          </div>
        </form>

        <hr />

        <ul className="doubts">
          {doubts.map((doubt) => (
            <li key={doubt.id}>
              <div>
                <strong>{doubt.title}</strong>
                <div className="muted" style={{ fontSize: 12 }}>{doubt.topic}</div>
                <div style={{ marginTop: 6 }}>{doubt.description}</div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div className="muted" style={{ fontSize: 13 }}>{doubt.resolved ? 'Resolved' : 'Open'}</div>
                {!doubt.resolved && (
                  <button className="btn" onClick={() => handleResolve(doubt.id)}>Resolve</button>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <aside className="panel card">
        <h3 className="muted">Quick tips</h3>
        <p className="muted">Keep titles short and include topic to help categorization.</p>
      </aside>
    </div>
  );
};

export default Doubt;