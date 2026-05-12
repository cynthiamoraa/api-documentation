import { useState, useMemo } from "react";
import {SectionHeader} from "./SectionHeader";
import {EndpointCard} from "./EndpointCard";
import {ParamTable} from "../ui/ParamTable";
import {CodeBlock} from "../ui/CodeBlock";
import {AICopyBlock} from "../ui/AICopyBlock";
import {TryPanel} from "../ui/TryPanel";
import { Field, SelectInput } from "../ui/Field";
import { MOCK_LEADS } from "../../constants/data";
import { runSimulator } from "../../utils/simulate";

const JOB_TITLES = [
  "VP Sales",
  "Head of Growth",
  "Founder",
  "CTO",
  "Marketing Director",
];
const INDUSTRIES = ["SaaS", "Fintech", "Healthcare", "E-commerce", "AI / ML"];
const LOCATIONS = [
  "United States",
  "United Kingdom",
  "Canada",
  "Australia",
  "Germany",
];
const SIZES = ["1–50", "50–500", "500–5000", "5000+"];

export  function LeadsSection({ showToast }) {
  return (
    <div id="section-leads">
      <SectionHeader
        icon="🎯"
        title="Lead Database"
        subtitle="Query 200M+ verified contacts with precision filters. Get verified emails, phones, and LinkedIn profiles."
      />
      <SearchEndpoint showToast={showToast} />
      <ExportEndpoint showToast={showToast} />
    </div>
  );
}

function SearchEndpoint({ showToast }) {
  const [title, setTitle] = useState("VP Sales");
  const [industry, setIndustry] = useState("SaaS");
  const [location, setLocation] = useState("United States");
  const [size, setSize] = useState("50–500");
  const [sim, setSim] = useState({
    status: "idle",
    statusCode: "",
    response: null,
  });

  // Deterministic-ish count so it doesn't flicker on every render
  const matchCount = useMemo(() => {
    const seed = (title + industry + location)
      .split("")
      .reduce((a, c) => a + c.charCodeAt(0), 0);
    return (((seed * 9301 + 49297) % 3000000) + 800000).toLocaleString();
  }, [title, industry, location]);

  const visibleLeads = useMemo(() => {
    const filtered = MOCK_LEADS.filter((l) => l.role === title);
    return (filtered.length ? filtered : MOCK_LEADS).slice(0, 4);
  }, [title]);

  async function run() {
    setSim({ status: "loading", statusCode: "", response: null });
    const data = await runSimulator("leads-search", {
      jobTitles: [title],
      industry,
      location,
    });
    setSim({ status: "ok", statusCode: "200 OK", response: data });
  }

  const snippets = {
    cURL: `curl -X POST https://api.nexuscale.ai/v2/leads/search \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -d '{
    "job_titles": ["VP Sales", "Head of Growth"],
    "industries": ["SaaS", "Technology"],
    "company_size": { "min": 50, "max": 500 },
    "locations": ["United States", "Canada"],
    "has_email": true,
    "limit": 25
  }'`,
    Python: `results = client.leads.search(
    job_titles=["VP Sales", "Head of Growth"],
    industries=["SaaS", "Technology"],
    company_size={"min": 50, "max": 500},
    locations=["United States"],
    has_email=True,
    limit=25,
)`,
  };

  return (
    <EndpointCard
      method="POST"
      path="/leads/search"
      desc="Search and filter the lead database"
    >
      <p className="text-[13px] text-nxs-secondary leading-relaxed mb-5">
        Search Nexuscale's 200M+ lead database using precise filters. Returns
        paginated results with verified contact data, company info, and LinkedIn
        profiles. Costs 1 credit per exported lead.
      </p>
      <ParamTable
        params={[
          {
            name: "job_titles",
            type: "array",
            required: false,
            desc: 'E.g. ["VP Sales","Head of Growth","Founder"]',
          },
          {
            name: "industries",
            type: "array",
            required: false,
            desc: "Industry names or NAICS codes.",
          },
          {
            name: "company_size",
            type: "object",
            required: false,
            desc: "{ min: 50, max: 500 } employee range.",
          },
          {
            name: "locations",
            type: "array",
            required: false,
            desc: "City, state, or country names.",
          },
          {
            name: "keywords",
            type: "array",
            required: false,
            desc: "Keywords to match in bio or company description.",
          },
          {
            name: "has_email",
            type: "boolean",
            required: false,
            desc: "Only return leads with a verified email.",
          },
          {
            name: "has_linkedin",
            type: "boolean",
            required: false,
            desc: "Only return leads with a LinkedIn profile.",
          },
          {
            name: "limit",
            type: "integer",
            required: false,
            desc: "Results per page (1–100). Default: 25",
          },
          {
            name: "page",
            type: "integer",
            required: false,
            desc: "Page number. Default: 1",
          },
        ]}
      />
      <CodeBlock
        snippets={snippets}
        aiKey="leads-search"
        onCopyAI={() => showToast("Copied for AI!")}
      />

      {/* Live filter demo */}
      <div
        className="mt-4 rounded-xl overflow-hidden border border-nxs-border"
        style={{ background: "#222228" }}
      >
        <div
          className="px-4 py-3 border-b border-nxs-border"
          style={{ background: "#28282f" }}
        >
          <span className="text-[10px] font-mono font-semibold uppercase tracking-widest text-nxs-muted">
            Live Filter Preview
          </span>
        </div>
        <div className="p-4">
          {/* Filter dropdowns */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
            <Field label="Job Title">
              <SelectInput
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                options={JOB_TITLES}
              />
            </Field>
            <Field label="Industry">
              <SelectInput
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                options={INDUSTRIES}
              />
            </Field>
            <Field label="Location">
              <SelectInput
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                options={LOCATIONS}
              />
            </Field>
            <Field label="Company Size">
              <SelectInput
                value={size}
                onChange={(e) => setSize(e.target.value)}
                options={SIZES}
              />
            </Field>
          </div>

          {/* Match count */}
          <p className="text-[13px] text-nxs-secondary mb-3 border-t border-nxs-border pt-4">
            Showing{" "}
            <span className="font-mono font-semibold text-nxs-accent">
              {matchCount}
            </span>{" "}
            matching leads from database
          </p>

          {/* Lead rows */}
          <div>
            {visibleLeads.map((lead) => (
              <div
                key={lead.name}
                className="flex items-center gap-3 py-2 border-b border-nxs-border last:border-b-0"
              >
                <div
                  className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0 text-nxs-accent"
                  style={{
                    background: "rgba(99,102,241,0.18)",
                    border: "1px solid rgba(99,102,241,0.28)",
                  }}
                >
                  {lead.init}
                </div>
                <span className="font-medium text-[12.5px] text-nxs-text flex-1">
                  {lead.name}
                </span>
                <span className="text-[12px] text-nxs-muted flex-1">
                  {lead.role}
                </span>
                <span className="text-[12px] text-nxs-secondary flex-1">
                  {lead.company}
                </span>
                <span
                  className="text-[10px] font-mono px-2 py-0.5 rounded text-nxs-green"
                  style={{ background: "rgba(52,211,153,0.12)" }}
                >
                  ✓ email
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Simulator */}
      <TryPanel
        endpointLabel="POST /leads/search"
        status={sim.status}
        statusCode={sim.statusCode}
        response={sim.response}
        onRun={run}
        fields={
          <>
            <Field label="job_title">
              <SelectInput
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                options={JOB_TITLES}
              />
            </Field>
            <Field label="industry">
              <SelectInput
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                options={INDUSTRIES}
              />
            </Field>
          </>
        }
      />
      <AICopyBlock aiKey="leads-search" showToast={showToast} />
    </EndpointCard>
  );
}

function ExportEndpoint({ showToast }) {
  const snippets = {
    cURL: `curl -X POST https://api.nexuscale.ai/v2/leads/export \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -d '{
    "search_id": "srch_01HXYZ",
    "format": "csv",
    "fields": ["name", "email", "linkedin_url", "company", "title"],
    "webhook_url": "https://yourapp.com/hooks/export"
  }'`,
  };

  return (
    <EndpointCard
      method="POST"
      path="/leads/export"
      desc="Export leads to CSV or JSON"
    >
      <p className="text-[13px] text-nxs-secondary leading-relaxed mb-5">
        Exports a saved search result set to CSV or JSON. Large exports are
        processed asynchronously and delivered via webhook. Each exported lead
        costs 1 credit.
      </p>
      <ParamTable
        params={[
          {
            name: "search_id",
            type: "string",
            required: true,
            desc: "ID of a previously run /leads/search.",
          },
          {
            name: "format",
            type: "string",
            required: false,
            desc: '"csv" or "json". Default: csv',
          },
          {
            name: "fields",
            type: "array",
            required: false,
            desc: "Fields to include in export. Default: all",
          },
          {
            name: "webhook_url",
            type: "string",
            required: false,
            desc: "URL to POST the download link to when ready.",
          },
        ]}
      />
      <CodeBlock snippets={snippets} />
    </EndpointCard>
  );
}
