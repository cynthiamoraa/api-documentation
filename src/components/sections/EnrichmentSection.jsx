import { useState } from "react";
import {SectionHeader} from "./SectionHeader";
import {EndpointCard} from "./EndpointCard";
import {ParamTable} from "../ui/ParamTable";
import {CodeBlock} from "../ui/CodeBlock";
import {TryPanel} from "../ui/TryPanel";
import {AICopyBlock} from "../ui/AICopyBlock";
import { Field, TextInput, SelectInput } from "../ui/Field";
import { runSimulator } from "../../utils/simulate";

export  function EnrichmentSection({ showToast }) {
  return (
    <div id="section-enrichment">
      <SectionHeader
        icon="🔍"
        title="Data Enrichment"
        subtitle="Drop in a LinkedIn URL. Get back a full profile: bio, company history, posts, contact info."
      />
      <ProfileEndpoint showToast={showToast} />
      <BulkEndpoint showToast={showToast} />
      <CompanyEndpoint showToast={showToast} />
    </div>
  );
}

function ProfileEndpoint({ showToast }) {
  const [linkedinUrl, setLinkedinUrl] = useState(
    "https://linkedin.com/in/sarah-jones"
  );
  const [fields, setFields] = useState("all");
  const [sim, setSim] = useState({
    status: "idle",
    statusCode: "",
    response: null,
  });

  async function run() {
    setSim({ status: "loading", statusCode: "", response: null });
    const data = await runSimulator("enrich-profile", { linkedinUrl });
    setSim({ status: "ok", statusCode: "200 OK", response: data });
  }

  const snippets = {
    cURL: `curl -X POST https://api.nexuscale.ai/v2/enrich/profile \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -d '{
    "linkedin_url": "https://linkedin.com/in/sarah-jones",
    "fields": ["bio", "company", "email", "posts"],
    "include_posts": true,
    "include_email": true
  }'`,
    "Node.js": `const profile = await client.enrich.profile({
  linkedin_url: 'https://linkedin.com/in/sarah-jones',
  fields: ['bio', 'company', 'email', 'posts'],
  include_email: true,
})`,
    Python: `profile = client.enrich.profile(
    linkedin_url="https://linkedin.com/in/sarah-jones",
    fields=["bio", "company", "email", "posts"],
    include_email=True
)`,
  };

  return (
    <EndpointCard
      method="POST"
      path="/enrich/profile"
      desc="Enrich a LinkedIn profile"
    >
      <p className="text-[13px] text-nxs-secondary leading-relaxed mb-5">
        Takes a LinkedIn profile URL and returns a full enriched record —
        including bio, work history, education, recent posts, contact emails,
        phone numbers, and a confidence score for each field. Costs 1 credit per
        profile.
      </p>
      <ParamTable
        params={[
          {
            name: "linkedin_url",
            type: "string",
            required: true,
            desc: "LinkedIn profile URL to enrich.",
          },
          {
            name: "fields",
            type: "array",
            required: false,
            desc: "Fields to return: bio, company, posts, email, phone, education. Default: all",
          },
          {
            name: "include_posts",
            type: "boolean",
            required: false,
            desc: "Include last 10 LinkedIn posts. Default: true",
          },
          {
            name: "include_email",
            type: "boolean",
            required: false,
            desc: "Attempt to find a verified email address.",
          },
        ]}
      />
      <CodeBlock
        snippets={snippets}
        aiKey="enrich-profile"
        onCopyAI={() => showToast("Copied for AI!")}
      />
      <TryPanel
        endpointLabel="POST /enrich/profile"
        status={sim.status}
        statusCode={sim.statusCode}
        response={sim.response}
        onRun={run}
        fields={
          <>
            <Field label="linkedin_url">
              <TextInput
                value={linkedinUrl}
                onChange={(e) => setLinkedinUrl(e.target.value)}
              />
            </Field>
            <Field label="fields">
              <SelectInput
                value={fields}
                onChange={(e) => setFields(e.target.value)}
                options={[
                  "all",
                  "bio, company only",
                  "email, phone only",
                  "posts only",
                ]}
              />
            </Field>
          </>
        }
      />
      <AICopyBlock aiKey="enrich-profile" showToast={showToast} />
    </EndpointCard>
  );
}

function BulkEndpoint({ showToast }) {
  const snippets = {
    cURL: `curl -X POST https://api.nexuscale.ai/v2/enrich/bulk \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -d '{
    "linkedin_urls": [
      "https://linkedin.com/in/sarah-jones",
      "https://linkedin.com/in/alex-chen",
      "https://linkedin.com/in/mike-roberts"
    ],
    "webhook_url": "https://yourapp.com/hooks/enrich",
    "fields": ["bio", "company", "email"]
  }'`,
  };

  return (
    <EndpointCard
      method="POST"
      path="/enrich/bulk"
      desc="Bulk enrich up to 1000 profiles"
    >
      <p className="text-[13px] text-nxs-secondary leading-relaxed mb-5">
        Submit up to 1000 LinkedIn URLs in a single request. Results are
        processed asynchronously and delivered via webhook or available for
        polling. Ideal for enriching exported lead lists.
      </p>
      <ParamTable
        params={[
          {
            name: "linkedin_urls",
            type: "array",
            required: true,
            desc: "Array of LinkedIn profile URLs (max 1000).",
          },
          {
            name: "webhook_url",
            type: "string",
            required: false,
            desc: "URL to POST results to when processing is complete.",
          },
          {
            name: "fields",
            type: "array",
            required: false,
            desc: "Fields to enrich per profile. Default: all",
          },
        ]}
      />
      <CodeBlock
        snippets={snippets}
        aiKey="bulk-enrich"
        onCopyAI={() => showToast("Copied for AI!")}
      />
    </EndpointCard>
  );
}

function CompanyEndpoint({ showToast }) {
  const snippets = {
    cURL: `curl "https://api.nexuscale.ai/v2/enrich/company?domain=techcorp.io" \\
  -H "Authorization: Bearer YOUR_API_KEY"`,
  };

  return (
    <EndpointCard
      method="GET"
      path="/enrich/company"
      desc="Enrich a company by domain"
    >
      <p className="text-[13px] text-nxs-secondary leading-relaxed mb-5">
        Enriches a company record using their domain name. Returns company size,
        industry, funding stage, tech stack, and key contacts.
      </p>
      <ParamTable
        params={[
          {
            name: "domain",
            type: "string",
            required: true,
            desc: "Company domain to enrich (e.g. techcorp.io).",
          },
          {
            name: "fields",
            type: "array",
            required: false,
            desc: "Fields to return. Default: all",
          },
        ]}
      />
      <CodeBlock snippets={snippets} />
    </EndpointCard>
  );
}
