// src/App.jsx
import { useState } from "react";
import { C } from "./constants/colors";
import { CATEGORIES } from "./constants/endpoints";
import { Header } from "./components/layout/Header";
import { Sidebar } from "./components/layout/Sidebar";
import { Toast } from "./components/ui/Toast";
import { UptimeSection } from "./components/sections/UptimeSection";
import { ConnectionsSection } from "./components/sections/ConnectionsSections"
import { EmailSection } from "./components/sections/EmailSection";
import { DomainsSection } from "./components/sections/DomainsSection";
import { LinkedInSection } from "./components/sections/LinkedInSection";
import { EnrichmentSection } from "./components/sections/EnrichmentSection";
import { LeadsSection } from "./components/sections/LeadsSection";
import { DnsSection } from "./components/sections/DnsSection";
import { useToast } from "./hooks/useToast";
import { useActiveSection } from "./hooks/useActiveSection";
import { copyToClipboard } from "./utils/clipboard";

const SECTION_IDS = CATEGORIES.filter((c) => c.id !== "all").map((c) => c.id);

export default function App() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { toast, showToast, dismissToast } = useToast();
  const activeSectionId = useActiveSection(SECTION_IDS, 80);

  const sectionVisible = (cat) =>
    activeFilter === "all" || activeFilter === cat;

  const handleGetApiKey = () => {
    showToast("Redirecting to API key management…");
    // In production: window.location.href = "https://app.nexuscale.ai/api-keys";
  };


  return (
    <div
      className="min-h-screen font-sans"
      style={{ background: C.bg, color: C.textPrimary }}
    >
      {/* ── Toast ── */}
      <Toast message={toast} onDismiss={dismissToast} />

      {/* ── Header ── */}
      <Header
        onGetApiKey={handleGetApiKey}
        showToast={showToast}
        sidebarOpen={sidebarOpen}
        onToggleSidebar={() => setSidebarOpen((prev) => !prev)}
      />

      <div className="flex pt-[60px]">
        {/* ── Sidebar ── */}
        <Sidebar
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          activeSectionId={activeSectionId}
          open={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        {/* ── Main content ── */}
        <main className="flex-1 min-h-screen md:ml-[260px]">
          {/* Hero banner */}
          <div
            className="px-10 py-10"
            style={{
              background: C.bgPanel,
              borderBottom: `1px solid ${C.border}`,
            }}
          >
            <div className="max-w-[900px]">
              <h1
                className="text-[26px] font-semibold tracking-tight mb-2"
                style={{ color: C.textPrimary }}
              >
                Nexuscale API Reference
              </h1>
              <p
                className="text-[14px] leading-relaxed max-w-xl"
                style={{ color: C.textSecondary }}
              >
                Connect accounts, send outreach, manage hosted email, enrich
                leads, and query our 200M+ contact database — all in one
                programmable API.
              </p>

              {/* Stats row */}
              <div className="flex items-center gap-6 mt-5 flex-wrap">
                {[
                  ["200M+", "leads in database"],
                  ["99.9%", "uptime SLA"],
                  ["<200ms", "avg response"],
                  ["REST", "JSON API"],
                ].map(([val, label]) => (
                  <div key={label} className="flex items-center gap-2">
                    <span
                      className="text-[15px] font-semibold font-mono"
                      style={{ color: C.accent }}
                    >
                      {val}
                    </span>
                    <span
                      className="text-[12px]"
                      style={{ color: C.textMuted }}
                    >
                      {label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Base URL pill */}
              <div
                className="inline-flex items-center gap-3 mt-5 px-4 py-2 rounded-lg font-mono text-[13px]"
                style={{
                  background: C.bgDeep,
                  border: `1px solid ${C.border}`,
                }}
              >
                <span style={{ color: C.textSecondary }}>Base URL:</span>
                <span style={{ color: C.green }}>
                  https://api.nexuscale.ai/v2
                </span>
                <button
                  className="cursor-pointer transition-colors duration-150"
                  style={{ color: C.textMuted }}
                  onClick={() => {
                    copyToClipboard("https://api.nexuscale.ai/v2");
                    showToast("Copied!");
                  }}
                  onMouseEnter={(e) => (e.target.style.color = C.accent)}
                  onMouseLeave={(e) => (e.target.style.color = C.textMuted)}
                  aria-label="Copy base URL"
                >
                  ⎘ copy
                </button>
              </div>
            </div>
          </div>

          {/* Section content */}
          <div className="px-10 py-10 max-w-[960px] space-y-16">
            {sectionVisible("uptime") && <UptimeSection />}
            {sectionVisible("connect") && (
              <ConnectionsSection showToast={showToast} />
            )}
            {sectionVisible("email") && <EmailSection showToast={showToast} />}
            {sectionVisible("domains") && (
              <DomainsSection showToast={showToast} />
            )}
            {sectionVisible("linkedin") && (
              <LinkedInSection showToast={showToast} />
            )}
            {sectionVisible("enrichment") && (
              <EnrichmentSection showToast={showToast} />
            )}
            {sectionVisible("leads") && <LeadsSection showToast={showToast} />}
            {sectionVisible("dns") && <DnsSection showToast={showToast} />}
          </div>
        </main>
      </div>
    </div>
  );
}
