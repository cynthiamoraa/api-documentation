// src/components/sections/UptimeSection.jsx
//
// Drop-in uptime dashboard matching the Nexuscale API docs design system.
// Uses the same C tokens, SectionHeader, and layout patterns as all other sections.
//
// To wire to real data:
//   - Replace SERVICES[n].history with data from GET /api/status/history
//   - Replace INCIDENTS with data from GET /api/status/incidents
//   - Replace the simulated ping with a real fetch to your /api/health endpoint
//
// Chart.js is loaded via CDN in index.html (see instructions at bottom of this file).

import { useState, useEffect, useRef, useCallback } from "react";
import { C } from "../../constants/colors";
import { SectionHeader } from "../sections/SectionHeader";
import { isMockMode } from "../../utils/apiClient";

// ─────────────────────────────────────────────────────────────────────────────
// Constants & seed data
// ─────────────────────────────────────────────────────────────────────────────

const SERVICES = [
  {
    id: "api",
    name: "API",
    icon: "🖥️",
    uptime: 99.81,
    status: "operational",
    history: generateHistory(90, "rare"),
  },
  {
    id: "lead-db",
    name: "Lead Database",
    icon: "🗄️",
    uptime: 99.95,
    status: "operational",
    history: generateHistory(90, "rare"),
  },
  {
    id: "email",
    name: "Email Delivery",
    icon: "📬",
    uptime: 99.73,
    status: "operational",
    history: generateHistory(90, "occasional"),
  },
  {
    id: "linkedin",
    name: "LinkedIn Outreach",
    icon: "💼",
    uptime: 99.6,
    status: "operational",
    history: generateHistory(90, "occasional"),
  },
  {
    id: "enrichment",
    name: "Enrichment",
    icon: "🔍",
    uptime: 100.0,
    status: "operational",
    history: generateHistory(90, "none"),
  },
  {
    id: "domains",
    name: "Domain Manager",
    icon: "🌐",
    uptime: 100.0,
    status: "operational",
    history: generateHistory(90, "none"),
  },
  {
    id: "webhooks",
    name: "Webhooks",
    icon: "🔗",
    uptime: 99.88,
    status: "operational",
    history: generateHistory(90, "rare"),
  },
];

// Each history entry: { date: Date, state: "ok" | "degraded" | "outage" }
function generateHistory(days, frequency) {
  const result = [];
  for (let i = 0; i < days; i++) {
    const r = Math.random();
    let state = "ok";
    if (frequency === "rare" && r > 0.97)
      state = r > 0.99 ? "outage" : "degraded";
    if (frequency === "occasional" && r > 0.93)
      state = r > 0.97 ? "outage" : "degraded";
    const d = new Date();
    d.setDate(d.getDate() - (days - 1 - i));
    result.push({ date: d, state });
  }
  return result;
}

// 90 days of mock response-time data (ms) — replace with real API data
function generateResponseData(days) {
  const points = [];
  for (let i = 0; i < days; i++) {
    const base = 130 + Math.sin(i * 0.3) * 20;
    const noise = (Math.random() - 0.5) * 40;
    const spike = Math.random() > 0.95 ? Math.random() * 200 : 0;
    points.push(Math.max(60, Math.round(base + noise + spike)));
  }
  return points;
}

const RESPONSE_DATA_90D = generateResponseData(90);

const INCIDENTS = [
  {
    date: "May 12, 2026",
    items: [],
  },
  {
    date: "May 11, 2026",
    items: [],
  },
  {
    date: "Apr 28, 2026",
    items: [
      {
        title: "Connection delays affecting API endpoints",
        resolved: true,
        entries: [
          {
            status: "resolved",
            time: "Apr 28, 14:12 UTC",
            text: "Incident fully resolved. All endpoints nominal.",
          },
          {
            status: "monitoring",
            time: "Apr 28, 14:02 UTC",
            text: "Fix deployed, monitoring results.",
          },
          {
            status: "investigating",
            time: "Apr 28, 12:20 UTC",
            text: "Users experiencing elevated latency on /leads/search and /enrich/profile. We are investigating.",
          },
        ],
      },
    ],
  },
  {
    date: "Apr 15, 2026",
    items: [
      {
        title: "Email delivery degraded for hosted mailboxes",
        resolved: true,
        entries: [
          {
            status: "resolved",
            time: "Apr 15, 09:44 UTC",
            text: "Delivery fully restored. Root cause: upstream SMTP relay timeout.",
          },
          {
            status: "identified",
            time: "Apr 15, 09:10 UTC",
            text: "Issue identified with SMTP relay — switching to backup relay.",
          },
          {
            status: "investigating",
            time: "Apr 15, 08:53 UTC",
            text: "Investigating delayed outbound email from hosted mailboxes.",
          },
        ],
      },
    ],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────────

function formatDay(d) {
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function formatTime() {
  return new Date().toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

function barColor(state) {
  if (state === "ok") return C.green;
  if (state === "degraded") return C.amber;
  if (state === "outage") return C.red;
  return "#374151";
}

function barHeight(state) {
  if (state === "ok") return 28;
  if (state === "degraded") return 18;
  if (state === "outage") return 8;
  return 4;
}

const STATUS_META = {
  operational: { label: "Operational", bg: C.greenDim, text: C.green },
  degraded: { label: "Degraded", bg: C.amberDim, text: C.amber },
  outage: { label: "Outage", bg: C.redDim, text: C.red },
};

const INCIDENT_STATUS_COLORS = {
  resolved: C.green,
  monitoring: "#60a5fa",
  investigating: C.amber,
  identified: C.red,
};

// ─────────────────────────────────────────────────────────────────────────────
// Sub-components
// ─────────────────────────────────────────────────────────────────────────────

function MetricCard({ label, value, sub }) {
  return (
    <div
      id="section-uptime"
      className="rounded-xl p-4"
      style={{ background: C.bgCard, border: `1px solid ${C.border}` }}
    >
      <div
        className="text-[11px] font-mono uppercase tracking-widest mb-1"
        style={{ color: C.textMuted }}
      >
        {label}
      </div>
      <div
        className="text-[22px] font-semibold font-mono"
        style={{ color: C.textPrimary }}
      >
        {value}
      </div>
      {sub && (
        <div className="text-[11px] mt-1" style={{ color: C.textMuted }}>
          {sub}
        </div>
      )}
    </div>
  );
}

function ServiceRow({ service, rangeStart }) {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const meta = STATUS_META[service.status] ?? STATUS_META.operational;

  // Only show bars within the selected range
  const bars = service.history.slice(90 - rangeStart);

  return (
    <div
      className="mb-3 rounded-xl p-4"
      style={{ background: C.bgPanel, border: `1px solid ${C.border}` }}
    >
      {/* Top row: name + status badge */}
      <div className="flex items-center justify-between mb-3">
        <div
          className="flex items-center gap-2 text-[13px] font-medium"
          style={{ color: C.textPrimary }}
        >
          <span>{service.icon}</span>
          {service.name}
        </div>
        <span
          className="text-[11px] font-mono px-3 py-0.5 rounded-full"
          style={{ background: meta.bg, color: meta.text }}
        >
          {meta.label}
        </span>
      </div>

      {/* Bar chart */}
      <div
        className="flex items-end gap-[2px]"
        style={{ height: "32px" }}
        role="img"
        aria-label={`${service.name} uptime history: ${service.uptime}% over selected period`}
      >
        {bars.map((h, i) => (
          <div
            key={i}
            className="relative flex-1 rounded-sm cursor-default transition-opacity duration-150"
            style={{
              height: `${barHeight(h.state)}px`,
              minHeight: "4px",
              background: barColor(h.state),
              opacity: hoveredIndex !== null && hoveredIndex !== i ? 0.5 : 1,
            }}
            onMouseEnter={() => setHoveredIndex(i)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            {/* Tooltip */}
            {hoveredIndex === i && (
              <div
                className="absolute bottom-[calc(100%+6px)] left-1/2 -translate-x-1/2 z-10
                            text-[11px] font-mono px-2 py-1 rounded-lg whitespace-nowrap pointer-events-none"
                style={{
                  background: C.bgDeep,
                  border: `1px solid ${C.border}`,
                  color: C.textPrimary,
                }}
              >
                {formatDay(h.date)}:{" "}
                <span style={{ color: barColor(h.state) }}>
                  {h.state.charAt(0).toUpperCase() + h.state.slice(1)}
                </span>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Labels */}
      <div className="flex justify-between items-center mt-2">
        <span className="text-[10px] font-mono" style={{ color: C.textMuted }}>
          {rangeStart} days ago
        </span>
        <span
          className="text-[12px] font-mono font-medium"
          style={{ color: C.textSecondary }}
        >
          {service.uptime.toFixed(2)}% uptime
        </span>
        <span className="text-[10px] font-mono" style={{ color: C.textMuted }}>
          Today
        </span>
      </div>
    </div>
  );
}

function IncidentEntry({ status, time, text }) {
  const color = INCIDENT_STATUS_COLORS[status] ?? C.textSecondary;
  return (
    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 text-[12px] mb-2">
      <span className="font-mono font-semibold" style={{ color }}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
      <span style={{ color: C.textSecondary }}>— {text}</span>
      <span
        className="ml-auto font-mono text-[10px] whitespace-nowrap"
        style={{ color: C.textMuted }}
      >
        {time}
      </span>
    </div>
  );
}

function IncidentCard({ incident }) {
  const borderColor = incident.resolved ? C.green : C.amber;
  return (
    <div
      className="rounded-xl p-4 mb-3"
      style={{
        background: C.bgPanel,
        border: `1px solid ${C.border}`,
        borderLeft: `3px solid ${borderColor}`,
      }}
    >
      <div
        className="text-[13px] font-medium mb-3"
        style={{ color: C.textPrimary }}
      >
        {incident.title}
      </div>
      {incident.entries.map((e, i) => (
        <IncidentEntry key={i} {...e} />
      ))}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Response-time chart (Chart.js)
// ─────────────────────────────────────────────────────────────────────────────

function ResponseChart({ rangeDays }) {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);

  const buildDataset = useCallback((days) => {
    const slice = RESPONSE_DATA_90D.slice(90 - days);
    const labels = slice.map((_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - (slice.length - 1 - i));
      // Only label first, last, and evenly distributed ticks
      const step = Math.max(1, Math.floor(slice.length / 6));
      return i === 0 || i === slice.length - 1 || i % step === 0
        ? formatDay(d)
        : "";
    });
    return { labels, data: slice };
  }, []);

  useEffect(() => {
    if (!canvasRef.current || typeof window.Chart === "undefined") return;

    const { labels, data } = buildDataset(rangeDays);

    if (chartRef.current) {
      // Update existing chart
      chartRef.current.data.labels = labels;
      chartRef.current.data.datasets[0].data = data;
      chartRef.current.update("active");
      return;
    }

    // Create chart
    chartRef.current = new window.Chart(canvasRef.current, {
      type: "line",
      data: {
        labels,
        datasets: [
          {
            label: "Response time (ms)",
            data,
            borderColor: C.accent,
            backgroundColor: C.accentGlow,
            borderWidth: 1.5,
            pointRadius: 0,
            pointHoverRadius: 4,
            pointHoverBackgroundColor: C.accent,
            fill: true,
            tension: 0.4,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: "index", intersect: false },
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: { label: (ctx) => `${ctx.parsed.y}ms` },
            backgroundColor: C.bgDeep,
            borderColor: C.border,
            borderWidth: 1,
            titleColor: C.textSecondary,
            bodyColor: C.textPrimary,
          },
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { color: C.textMuted, font: { size: 10 }, maxRotation: 0 },
            border: { display: false },
          },
          y: {
            min: 0,
            grid: { color: C.borderSubtle },
            ticks: {
              color: C.textMuted,
              font: { size: 10 },
              callback: (v) => `${v}ms`,
            },
            border: { display: false },
          },
        },
      },
    });

    return () => {
      chartRef.current?.destroy();
      chartRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Update when range changes without recreating
  useEffect(() => {
    if (!chartRef.current) return;
    const { labels, data } = buildDataset(rangeDays);
    chartRef.current.data.labels = labels;
    chartRef.current.data.datasets[0].data = data;
    chartRef.current.update("active");
  }, [rangeDays, buildDataset]);

  return (
    <div style={{ position: "relative", width: "100%", height: "180px" }}>
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={`Line chart of API response time over the last ${rangeDays} days`}
      >
        API response time history — average ~140ms.
      </canvas>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Main section component
// ─────────────────────────────────────────────────────────────────────────────

const RANGE_OPTIONS = [
  { label: "90d", days: 90 },
  { label: "30d", days: 30 },
  { label: "7d", days: 7 },
];

export function UptimeSection() {
  const [rangeDays, setRangeDays] = useState(90);
  const [liveTime, setLiveTime] = useState(formatTime());
  const [liveResponse, setLiveResponse] = useState(142);
  const [chartJsReady, setChartJsReady] = useState(
    typeof window !== "undefined" && typeof window.Chart !== "undefined"
  );

  // Tick the clock every second
  useEffect(() => {
    const id = setInterval(() => setLiveTime(formatTime()), 1000);
    return () => clearInterval(id);
  }, []);

  // Simulate a live response-time fluctuation every 3s
  // Replace with: fetch("/api/health").then(measureRoundTrip)
  useEffect(() => {
    const id = setInterval(() => {
      const base = 130 + Math.sin(Date.now() / 10_000) * 15;
      setLiveResponse(Math.round(base + (Math.random() - 0.5) * 30));
    }, 3_000);
    return () => clearInterval(id);
  }, []);

  // Lazy-load Chart.js from CDN if not already present
  useEffect(() => {
    if (typeof window.Chart !== "undefined") {
      setChartJsReady(true);
      return;
    }
    const script = document.createElement("script");
    script.src =
      "https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.1/chart.umd.js";
    script.async = true;
    script.onload = () => setChartJsReady(true);
    script.onerror = () =>
      console.error("[UptimeSection] Failed to load Chart.js");
    document.head.appendChild(script);
  }, []);

  // Overall status — "operational" unless any service is degraded/outage
  const overallStatus = SERVICES.every((s) => s.status === "operational")
    ? "operational"
    : SERVICES.some((s) => s.status === "outage")
    ? "outage"
    : "degraded";

  const overallMeta = STATUS_META[overallStatus];

  return (
    <div id="section-uptime">
      <SectionHeader
        icon="📡"
        title="API Status & Uptime"
        subtitle="Real-time status and 90-day uptime history across all Nexuscale services."
      />

      {/* ── Overall status banner ── */}
      <div
        className="flex items-center justify-between rounded-xl px-5 py-4 mb-6"
        style={{
          background: overallMeta.bg,
          border: `1px solid ${overallMeta.text}33`,
        }}
      >
        <div className="flex items-center gap-3">
          {/* Pulsing dot */}
          <span
            className="w-2.5 h-2.5 rounded-full flex-shrink-0"
            style={{
              background: overallMeta.text,
              boxShadow: `0 0 0 4px ${overallMeta.bg}`,
              animation:
                overallStatus === "operational"
                  ? "uptime-pulse 2s infinite"
                  : "none",
            }}
          />
          <style>{`
            @keyframes uptime-pulse {
              0%,100% { box-shadow: 0 0 0 4px ${overallMeta.bg}; }
              50%      { box-shadow: 0 0 0 8px ${overallMeta.text}22; }
            }
          `}</style>
          <span
            className="text-[14px] font-semibold"
            style={{ color: overallMeta.text }}
          >
            {overallStatus === "operational"
              ? "All systems operational"
              : overallStatus === "degraded"
              ? "Degraded performance on some services"
              : "Active outage — we are investigating"}
          </span>
          {isMockMode && (
            <span
              className="text-[10px] font-mono px-2 py-0.5 rounded"
              style={{ background: C.amberDim, color: C.amber }}
            >
              simulated data
            </span>
          )}
        </div>
        <span
          className="text-[11px] font-mono"
          style={{ color: overallMeta.text }}
        >
          {liveTime}
        </span>
      </div>

      {/* ── Metric summary cards ── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        <MetricCard label="API uptime (90d)" value="99.81%" sub="3 incidents" />
        <MetricCard
          label="Avg response"
          value={`${liveResponse}ms`}
          sub="p95: 310ms"
        />
        <MetricCard label="Incidents (30d)" value="1" sub="all resolved" />
        <MetricCard
          label="Last incident"
          value="Apr 28"
          sub="connection delays"
        />
      </div>

      {/* ── Services ── */}
      <div className="mb-6">
        <div
          className="flex items-center justify-between mb-3"
          style={{
            borderBottom: `1px solid ${C.border}`,
            paddingBottom: "12px",
          }}
        >
          <p
            className="text-[10px] font-mono font-semibold uppercase tracking-widest"
            style={{ color: C.textMuted }}
          >
            Services — uptime over {rangeDays} days
          </p>

          {/* Range selector */}
          <div className="flex gap-1.5">
            {RANGE_OPTIONS.map((opt) => (
              <button
                key={opt.label}
                onClick={() => setRangeDays(opt.days)}
                className="text-[11px] font-mono px-3 py-1 rounded-lg cursor-pointer transition-all duration-150"
                style={{
                  background:
                    rangeDays === opt.days ? C.accentDim : "transparent",
                  border: `1px solid ${
                    rangeDays === opt.days ? C.accent : C.border
                  }`,
                  color: rangeDays === opt.days ? C.accent : C.textMuted,
                }}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {SERVICES.map((svc) => (
          <ServiceRow key={svc.id} service={svc} rangeStart={rangeDays} />
        ))}

        {/* Legend */}
        <div className="flex gap-5 mt-3 flex-wrap">
          {[
            { color: C.green, label: "Operational" },
            { color: C.amber, label: "Degraded" },
            { color: C.red, label: "Outage" },
            { color: "#374151", label: "No data" },
          ].map(({ color, label }) => (
            <div key={label} className="flex items-center gap-2">
              <span
                className="w-3 h-3 rounded-sm flex-shrink-0"
                style={{ background: color }}
              />
              <span className="text-[11px]" style={{ color: C.textMuted }}>
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Response time chart ── */}
      <div
        className="rounded-xl p-5 mb-6"
        style={{ background: C.bgPanel, border: `1px solid ${C.border}` }}
      >
        <div className="flex items-center justify-between mb-4">
          <span
            className="text-[13px] font-medium"
            style={{ color: C.textPrimary }}
          >
            API response time
          </span>
          <div className="flex gap-1.5">
            {RANGE_OPTIONS.map((opt) => (
              <button
                key={opt.label}
                onClick={() => setRangeDays(opt.days)}
                className="text-[11px] font-mono px-3 py-1 rounded-lg cursor-pointer transition-all duration-150"
                style={{
                  background:
                    rangeDays === opt.days ? C.accentDim : "transparent",
                  border: `1px solid ${
                    rangeDays === opt.days ? C.accent : C.border
                  }`,
                  color: rangeDays === opt.days ? C.accent : C.textMuted,
                }}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {chartJsReady ? (
          <ResponseChart rangeDays={rangeDays} />
        ) : (
          <div
            className="flex items-center justify-center rounded-lg"
            style={{
              height: "180px",
              background: C.bgDeep,
              border: `1px solid ${C.border}`,
            }}
          >
            <span
              className="text-[12px] font-mono"
              style={{ color: C.textMuted }}
            >
              Loading chart…
            </span>
          </div>
        )}
      </div>

      {/* ── Incident log ── */}
      <div>
        <p
          className="text-[10px] font-mono font-semibold uppercase tracking-widest mb-4"
          style={{
            color: C.textMuted,
            borderBottom: `1px solid ${C.border}`,
            paddingBottom: "12px",
          }}
        >
          Incident history
        </p>

        {INCIDENTS.map((day, i) => (
          <div key={i} className="mb-5">
            <p
              className="text-[12px] font-medium mb-2"
              style={{ color: C.textSecondary }}
            >
              {day.date}
            </p>

            {day.items.length === 0 ? (
              <p className="text-[13px]" style={{ color: C.textMuted }}>
                No incidents reported.
              </p>
            ) : (
              day.items.map((inc, j) => <IncidentCard key={j} incident={inc} />)
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
