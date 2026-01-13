import { useState } from "react";
import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

/* ------------------ Circular Gauge ------------------ */
function CircularGauge({ value, label }) {
  const radius = 70;
  const stroke = 10;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div style={{ textAlign: "center" }}>
      <svg height={radius * 2} width={radius * 2}>
        <circle
          stroke="#334155"
          fill="transparent"
          strokeWidth={stroke}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />
        <motion.circle
          stroke="#2563eb"
          fill="transparent"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={offset}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.2 }}
        />
        <text
          x="50%"
          y="50%"
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize="18"
          fontWeight="bold"
        >
          {value}%
        </text>
      </svg>
      <p style={{ marginTop: 6, fontSize: 13 }}>{label}</p>
    </div>
  );
}

/* ------------------ MAIN DASHBOARD ------------------ */
export default function TelecomMonitoring() {
  const [dark, setDark] = useState(true);
  const [tab, setTab] = useState("dashboard");

  const barData = [
    { name: "Mon", traffic: 400 },
    { name: "Tue", traffic: 700 },
    { name: "Wed", traffic: 500 },
    { name: "Thu", traffic: 900 },
    { name: "Fri", traffic: 650 },
  ];

  const pieData = [
    { name: "Active", value: 65 },
    { name: "Archived", value: 20 },
    { name: "Secured", value: 15 },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: 24,
        background: dark ? "#020617" : "#f9fafb",
        color: dark ? "#e5e7eb" : "#111827",
      }}
    >
      {/* Header */}
      <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        Telecom Monitoring Platform
        <button
          onClick={() => setDark(!dark)}
          style={{
            float: "right",
            padding: "6px 12px",
            background: "#2563eb",
            border: "none",
            borderRadius: 6,
            color: "#fff",
            cursor: "pointer",
          }}
        >
          Toggle Theme
        </button>
      </motion.h1>

      {/* Tabs */}
      <div style={{ margin: "20px 0", display: "flex", gap: 10 }}>
        {["dashboard", "monitoring", "pairing", "transactions", "reports"].map(
          (t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              style={{
                padding: "8px 14px",
                borderRadius: 8,
                border: "none",
                background: tab === t ? "#2563eb" : "#334155",
                color: "#fff",
                cursor: "pointer",
              }}
            >
              {t.toUpperCase()}
            </button>
          )
        )}
      </div>

      {/* DASHBOARD */}
      {tab === "dashboard" && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 24,
              marginBottom: 30,
            }}
          >
            <CircularGauge value={82} label="Network Uptime" />
            <CircularGauge value={67} label="Data Integrity" />
            <CircularGauge value={91} label="Security Score" />
          </div>
        </motion.div>
      )}

      {/* MONITORING */}
      {tab === "monitoring" && (
        <ResponsiveContainer width="100%" height={320}>
          <BarChart data={barData}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="traffic" />
          </BarChart>
        </ResponsiveContainer>
      )}

      {/* PAIRING */}
      {tab === "pairing" && <h2>SIM & Device Pairing Management</h2>}

      {/* TRANSACTIONS */}
      {tab === "transactions" && <h2>Transaction Reversal Operations</h2>}

      {/* REPORTS */}
      {tab === "reports" && (
        <ResponsiveContainer width="100%" height={320}>
          <PieChart>
            <Pie data={pieData} dataKey="value" outerRadius={110}>
              {pieData.map((_, i) => (
                <Cell
                  key={i}
                  fill={["#2563eb", "#16a34a", "#f59e0b"][i]}
                />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
