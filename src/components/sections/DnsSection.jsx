import { useState } from "react";
import {SectionHeader} from "./SectionHeader";
import {EndpointCard} from "./EndpointCard";
import {ParamTable} from "../ui/ParamTable";
import {CodeBlock} from "../ui/CodeBlock";
import {TryPanel} from "../ui/TryPanel";
import {AICopyBlock} from "../ui/AICopyBlock";
import { Field, TextInput } from "../ui/Field";
import { DNS_RECORDS } from "../../constants/data";
import { runSimulator } from "../../utils/simulate";

export  function DnsSection({ showToast, onOpenModal }) {
  return (
    <div id="section-dns">
      <SectionHeader
        icon="⚙️"
        title="DNS Setup"
        subtitle="View and verify DNS records required for your domains and mailboxes."
      />
      <RecordsEndpoint showToast={showToast} onOpenModal={onOpenModal} />
      <VerifyEndpoint showToast={showToast} />
    </div>
  );
}

function RecordsEndpoint({ showToast, onOpenModal }) {
  const snippets = {
    cURL: `curl "https://api.nexuscale.ai/v2/dns/records?domain=example.com" \\
  -H "Authorization: Bearer YOUR_API_KEY"`,
  };

  return (
    <EndpointCard
      method="GET"
      path="/dns/records"
      desc="Get required DNS records for a domain"
    >
      <p className="text-[13px] text-nxs-secondary leading-relaxed mb-5">
        Returns all DNS records required to send email from your domain with
        Nexuscale — MX, SPF, DKIM, and DMARC. Verification status is shown per
        record.
      </p>
      <ParamTable
        params={[
          {
            name: "domain",
            type: "string",
            required: true,
            desc: "Domain to get DNS records for (e.g. example.com).",
          },
        ]}
      />
      <CodeBlock snippets={snippets} />

      {/* Inline DNS records table */}
      <div className="mt-5 mb-4">
        <p className="text-[10px] font-mono font-semibold uppercase tracking-widest text-nxs-muted mb-3">
          Sample Response — DNS Records for example.com
        </p>
        <div className="rounded-lg overflow-hidden border border-nxs-border overflow-x-auto">
          <table className="w-full border-collapse min-w-[560px]">
            <thead>
              <tr style={{ background: "#0f0f12" }}>
                {["Type", "Host", "Value", "TTL", "Status"].map((h) => (
                  <th
                    key={h}
                    className="text-left text-[11px] font-mono font-medium text-nxs-muted
                               px-4 py-2.5 border-b border-nxs-border"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {DNS_RECORDS.map((rec, i) => (
                <tr
                  key={rec.note + i}
                  className="border-b border-nxs-border last:border-b-0"
                >
                  <td className="px-4 py-3 font-mono font-bold text-[12px] text-nxs-amber">
                    {rec.type}
                  </td>
                  <td className="px-4 py-3 font-mono text-[12px] text-nxs-secondary">
                    {rec.host}
                  </td>
                  <td
                    className="px-4 py-3 font-mono text-[11px] text-nxs-secondary max-w-[200px] truncate"
                    title={rec.value}
                  >
                    {rec.value}
                  </td>
                  <td className="px-4 py-3 font-mono text-[11px] text-nxs-muted">
                    {rec.ttl}
                  </td>
                  <td className="px-4 py-3">
                    <span className="flex items-center gap-2">
                      <span
                        className={`w-2 h-2 rounded-full flex-shrink-0 ${
                          rec.status === "verified"
                            ? "bg-nxs-green shadow-[0_0_5px_#34d399]"
                            : "bg-nxs-amber shadow-[0_0_5px_#fbbf24]"
                        }`}
                      />
                      <span
                        className={`text-[11px] font-mono ${
                          rec.status === "verified"
                            ? "text-nxs-green"
                            : "text-nxs-amber"
                        }`}
                      >
                        {rec.status === "verified" ? "Verified" : "Pending"}
                      </span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Open DNS modal button */}
      <button
        onClick={onOpenModal}
        className="flex items-center gap-2 text-[12px] font-mono px-4 py-2.5 rounded-lg
                   border border-[#6366f14d] bg-[#6366f115] text-nxs-accent
                   hover:bg-[#6366f130] transition-all duration-150 mt-2"
      >
        ⚙️ Open DNS Setup Panel →
      </button>
    </EndpointCard>
  );
}

function VerifyEndpoint({ showToast }) {
  const [domain, setDomain] = useState("example.com");
  const [sim, setSim] = useState({
    status: "idle",
    statusCode: "",
    response: null,
  });

  async function run() {
    setSim({ status: "loading", statusCode: "", response: null });
    const data = await runSimulator("dns-verify", { domain });
    setSim({ status: "ok", statusCode: "200 OK", response: data });
  }

  const snippets = {
    cURL: `curl -X POST https://api.nexuscale.ai/v2/dns/verify \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -d '{ "domain": "example.com" }'`,
  };

  return (
    <EndpointCard
      method="POST"
      path="/dns/verify"
      desc="Trigger a DNS verification check"
    >
      <p className="text-[13px] text-nxs-secondary leading-relaxed mb-5">
        Manually triggers a DNS verification pass for your domain. Checks all
        required records (MX, SPF, DKIM, DMARC) and returns per-record pass/fail
        status. Useful after making DNS changes at your registrar.
      </p>
      <ParamTable
        params={[
          {
            name: "domain",
            type: "string",
            required: true,
            desc: "Domain to verify DNS records for.",
          },
        ]}
      />
      <CodeBlock
        snippets={snippets}
        aiKey="dns-verify"
        onCopyAI={() => showToast("Copied for AI!")}
      />
      <TryPanel
        endpointLabel="POST /dns/verify"
        status={sim.status}
        statusCode={sim.statusCode}
        response={sim.response}
        onRun={run}
        fields={
          <Field label="domain">
            <TextInput
              value={domain}
              onChange={(e) => setDomain(e.target.value)}
              placeholder="example.com"
            />
          </Field>
        }
      />
      <AICopyBlock aiKey="dns-verify" showToast={showToast} />
    </EndpointCard>
  );
}
