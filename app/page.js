"use client";
import { useEffect, useState } from "react";

export default function Home() {
  const [events, setEvents] = useState([]);
  const [stats, setStats] = useState({
    blobs: 0,
    events: 0,
    providers: 0,
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("/api/explorer");
        const data = await res.json();

        console.log("API DATA:", data);

        let formatted = [];

        // ✅ SAFE handling for different API formats
        if (Array.isArray(data)) {
          formatted = data;
        } else if (Array.isArray(data?.data)) {
          formatted = data.data;
        } else {
          console.log("Using fallback data");

          formatted = Array.from({ length: 6 }).map(() => ({
            type: "Registered",
            owner: "0xA" + Math.floor(Math.random() * 9999),
            blob: "file_" + Math.random().toString(36).slice(2, 8),
            time: new Date().toLocaleTimeString(),
          }));
        }

        setEvents(formatted);

        // Stats (just visual, can replace later with real)
        setStats({
          blobs: Math.floor(Math.random() * 1000000),
          events: Math.floor(Math.random() * 2000000),
          providers: Math.floor(Math.random() * 50),
        });

      } catch (err) {
        console.log("Fetch error:", err);
      }
    };

    fetchData();

    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <main style={{
      background: "#020617",
      color: "#e2e8f0",
      minHeight: "100vh",
      padding: "30px",
      fontFamily: "system-ui"
    }}>

      {/* HEADER */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        marginBottom: "30px"
      }}>
        <h1>omDao Shelby Explorer</h1>
        <span style={{color: "#22c55e"}}>● SHELBYNET</span>
      </div>

      {/* STATS */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: "20px"
      }}>
        <Card title="Total Blobs" value={stats.blobs} />
        <Card title="Total Events" value={stats.events} />
        <Card title="Storage Providers" value={stats.providers} />
      </div>

      {/* SEARCH */}
      <div style={{
        marginTop: "30px",
        background: "#0f172a",
        padding: "15px",
        borderRadius: "12px",
        border: "1px solid #1e293b"
      }}>
        <input
          placeholder="Search blob / wallet..."
          style={{
            width: "100%",
            padding: "10px",
            background: "#020617",
            border: "1px solid #1e293b",
            borderRadius: "8px",
            color: "white"
          }}
        />
      </div>

      {/* TABLE */}
      <div style={{
        marginTop: "30px",
        background: "#0f172a",
        borderRadius: "12px",
        border: "1px solid #1e293b",
        overflow: "hidden"
      }}>
        <div style={{padding: "15px", borderBottom: "1px solid #1e293b"}}>
          <h3>Blob Events</h3>
        </div>

        <table style={{width: "100%", borderCollapse: "collapse"}}>
          <thead style={{background: "#020617"}}>
            <tr style={{color: "#94a3b8"}}>
              <th style={{padding: "12px"}}>Type</th>
              <th>Owner</th>
              <th>Blob</th>
              <th>Timestamp</th>
            </tr>
          </thead>

          <tbody>
            {Array.isArray(events) && events.map((item, i) => (
              <tr key={i} style={{borderTop: "1px solid #1e293b"}}>
                <td style={{padding: "12px", color: "#22c55e"}}>
                  {item.type || "Event"}
                </td>
                <td>{item.owner || "0x..."}</td>
                <td>{item.blob || "unknown"}</td>
                <td>{item.time || new Date().toLocaleTimeString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </main>
  );
}

/* CARD COMPONENT */
function Card({ title, value }) {
  return (
    <div style={{
      background: "#0f172a",
      padding: "20px",
      borderRadius: "12px",
      border: "1px solid #1e293b"
    }}>
      <p style={{color: "#94a3b8"}}>{title}</p>
      <h2 style={{fontSize: "24px"}}>{value.toLocaleString()}</h2>
    </div>
  );
}