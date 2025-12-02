import React, { useEffect, useState } from "react";

type Job = {
  id: string;
  title: string;
  description?: string | null;
  status: string;
  createdAt: string;
  completedAt: string | null;
};

// API exposta direto em localhost:4000
const API_BASE = "http://localhost:4000/api";

export const App: React.FC = () => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [creating, setCreating] = useState(false);

  async function loadJobs() {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/jobs`);
      const data = await res.json();
      setJobs(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function createJob(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    setCreating(true);
    try {
      await fetch(`${API_BASE}/jobs`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description })
      });
      setTitle("");
      setDescription("");
      await loadJobs();
    } catch (err) {
      console.error(err);
    } finally {
      setCreating(false);
    }
  }

  async function toggleJob(id: string) {
    try {
      await fetch(`${API_BASE}/jobs/${id}/toggle`, {
        method: "PATCH"
      });
      await loadJobs();
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    loadJobs();
  }, []);

  return (
    <div className="min-h-screen" style={{ background: "#020617", color: "#e2e8f0" }}>
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "24px 16px" }}>
        <header style={{ display: "flex", justifyContent: "space-between", marginBottom: 24 }}>
          <h1 style={{ fontSize: 24, fontWeight: 700 }}>OperatorFlow — Nível 19</h1>
          <button
            onClick={loadJobs}
            disabled={loading}
            style={{
              padding: "8px 16px",
              borderRadius: 999,
              border: "1px solid #1e293b",
              background: loading ? "#020617" : "#0f172a",
              color: "#e2e8f0",
              opacity: loading ? 0.7 : 1,
              cursor: "pointer"
            }}
          >
            {loading ? "Atualizando..." : "Atualizar"}
          </button>
        </header>

        {/* Card de criação */}
        <section
          style={{
            background: "#020617",
            borderRadius: 24,
            border: "1px solid #1e293b",
            padding: 16,
            marginBottom: 24,
            boxShadow: "0 18px 45px rgba(15,23,42,0.9)"
          }}
        >
          <form
            onSubmit={createJob}
            style={{ display: "flex", flexDirection: "column", gap: 12 }}
          >
            <input
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="Título do job..."
              style={{
                padding: "10px 12px",
                borderRadius: 999,
                border: "1px solid #1f2937",
                background: "#020617",
                color: "#e5e7eb"
              }}
            />
            <textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Descrição (opcional)..."
              rows={3}
              style={{
                padding: "10px 12px",
                borderRadius: 16,
                border: "1px solid #1f2937",
                background: "#020617",
                color: "#e5e7eb",
                resize: "vertical"
              }}
            />
            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <button
                type="submit"
                disabled={creating}
                style={{
                  padding: "10px 16px",
                  borderRadius: 999,
                  border: "none",
                  background: "#4f46e5",
                  color: "#e5e7eb",
                  cursor: "pointer",
                  opacity: creating ? 0.7 : 1
                }}
              >
                {creating ? "Criando..." : "Criar job"}
              </button>
            </div>
          </form>
        </section>

        {/* Lista */}
        <section
          style={{
            background: "#020617",
            borderRadius: 24,
            border: "1px solid #1e293b",
            padding: 16
          }}
        >
          <h2 style={{ fontWeight: 600, marginBottom: 12 }}>Jobs recentes</h2>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", fontSize: 14, borderCollapse: "collapse" }}>
              <thead style={{ textAlign: "left", color: "#9ca3af" }}>
                <tr>
                  <th style={{ padding: "8px 4px" }}>Título</th>
                  <th style={{ padding: "8px 4px" }}>Descrição</th>
                  <th style={{ padding: "8px 4px" }}>Status</th>
                  <th style={{ padding: "8px 4px" }}>Criado</th>
                  <th style={{ padding: "8px 4px" }}>Ação</th>
                </tr>
              </thead>
              <tbody>
                {jobs.map(job => {
                  const isDone = job.status === "done";
                  return (
                    <tr key={job.id} style={{ borderTop: "1px solid #111827" }}>
                      <td style={{ padding: "8px 4px" }}>{job.title}</td>
                      <td style={{ padding: "8px 4px", maxWidth: 260 }}>
                        <span style={{ color: "#9ca3af" }}>
                          {job.description && job.description.length > 80
                            ? job.description.slice(0, 80) + "..."
                            : job.description || "—"}
                        </span>
                      </td>
                      <td style={{ padding: "8px 4px" }}>
                        <span
                          style={{
                            display: "inline-block",
                            padding: "2px 10px",
                            borderRadius: 999,
                            fontSize: 12,
                            background: isDone ? "#065f46" : "#4b5563",
                            color: "#e5e7eb"
                          }}
                        >
                          {isDone ? "done" : "pending"}
                        </span>
                      </td>
                      <td style={{ padding: "8px 4px" }}>
                        {new Date(job.createdAt).toLocaleString()}
                      </td>
                      <td style={{ padding: "8px 4px" }}>
                        <button
                          onClick={() => toggleJob(job.id)}
                          style={{
                            padding: "6px 12px",
                            borderRadius: 999,
                            border: "1px solid #1f2937",
                            background: isDone ? "#020617" : "#22c55e",
                            color: isDone ? "#e5e7eb" : "#022c22",
                            cursor: "pointer",
                            fontSize: 12
                          }}
                        >
                          {isDone ? "Reabrir" : "Concluir"}
                        </button>
                      </td>
                    </tr>
                  );
                })}
                {jobs.length === 0 && !loading && (
                  <tr>
                    <td
                      colSpan={5}
                      style={{ padding: "16px 4px", textAlign: "center", color: "#6b7280" }}
                    >
                      Nenhum job ainda. Crie o primeiro acima.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
};
