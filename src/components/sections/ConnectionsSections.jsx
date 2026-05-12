import { useState } from "react";
import {SectionHeader} from "./SectionHeader";
import {EndpointCard} from "./EndpointCard";
import {ParamTable} from "../ui/ParamTable";
import {CodeBlock} from "../ui/CodeBlock";
import {TryPanel} from "../ui/TryPanel";
import {AICopyBlock} from "../ui/AICopyBlock";
import { Field, TextInput, SelectInput } from "../ui/Field";
import { runSimulator } from "../../utils/simulate";

export  function ConnectionsSection({ showToast }) {
  return (
    <div id="section-connect">
      <SectionHeader
        icon="🔗"
        title="Account Connections"
        subtitle="OAuth flows for Google, Outlook, and LinkedIn. Connect once, send forever."
      />
      <GoogleEndpoint showToast={showToast} />
      <OutlookEndpoint showToast={showToast} />
      <LinkedInEndpoint showToast={showToast} />
      <AccountsEndpoint showToast={showToast} />
    </div>
  );
}

function GoogleEndpoint({ showToast }) {
  const [redirect, setRedirect] = useState("https://yourapp.com/callback");
  const [scope, setScope] = useState("gmail.send,gmail.readonly");
  const [state, setState] = useState("csrf_token_xyz");
  const [sim, setSim] = useState({
    status: "idle",
    statusCode: "",
    response: null,
  });

  async function run() {
    setSim({ status: "loading", statusCode: "", response: null });
    const data = await runSimulator("google-auth", { redirect, state });
    setSim({ status: "ok", statusCode: "200 OK", response: data });
  }

  const snippets = {
    cURL: `curl -X POST https://api.nexuscale.ai/v2/auth/google \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "redirect_uri": "https://yourapp.com/auth/callback",
    "scopes": ["gmail.send", "gmail.readonly"],
    "state": "user_123_csrf_abc"
  }'`,
    "Node.js": `const nexus = require('@nexuscale/sdk')
const client = new nexus.Client('YOUR_API_KEY')

const { redirect_url } = await client.auth.google({
  redirect_uri: 'https://yourapp.com/auth/callback',
  scopes: ['gmail.send', 'gmail.readonly'],
  state: 'user_123_csrf_abc'
})
// Redirect your user to redirect_url`,
    Python: `from nexuscale import Client

client = Client("YOUR_API_KEY")
result = client.auth.google(
    redirect_uri="https://yourapp.com/auth/callback",
    scopes=["gmail.send", "gmail.readonly"],
    state="user_123_csrf_abc"
)
# Redirect user to result.redirect_url`,
  };

  return (
    <EndpointCard
      method="POST"
      path="/auth/google"
      desc="Initiate Google OAuth connection"
    >
      <p className="text-[13px] text-nxs-secondary leading-relaxed mb-5">
        Initiates the OAuth 2.0 authorization flow for a Google account. Returns
        a redirect URL that you send your user to. After authorization, Google
        calls your{" "}
        <code className="font-mono text-[11px] text-nxs-accent bg-[#6366f115] px-1 rounded">
          redirect_uri
        </code>{" "}
        with a code you exchange for tokens.
      </p>

      <ParamTable
        params={[
          {
            name: "redirect_uri",
            type: "string",
            required: true,
            desc: "Your callback URL after OAuth completes.",
          },
          {
            name: "scopes",
            type: "array",
            required: false,
            desc: 'Gmail scopes. Default: ["gmail.send","gmail.readonly"]',
          },
          {
            name: "state",
            type: "string",
            required: false,
            desc: "Arbitrary string passed back on redirect for CSRF protection.",
          },
          {
            name: "workspace_id",
            type: "string",
            required: false,
            desc: "Attach this connection to a specific workspace.",
          },
        ]}
      />

      <CodeBlock
        snippets={snippets}
        aiKey="google-auth"
        onCopyAI={(k) => {
          import("../../utils/clipboard").then((m) =>
            m.copyToClipboard(
              import("../../constants/data").then((d) => d.AI_CONTEXT[k])
            )
          );
          showToast("Copied for AI!");
        }}
      />

      <TryPanel
        endpointLabel="POST /auth/google"
        status={sim.status}
        statusCode={sim.statusCode}
        response={sim.response}
        onRun={run}
        fields={
          <>
            <Field label="redirect_uri">
              <TextInput
                value={redirect}
                onChange={(e) => setRedirect(e.target.value)}
              />
            </Field>
            <Field label="scopes">
              <SelectInput
                value={scope}
                onChange={(e) => setScope(e.target.value)}
                options={[
                  "gmail.send,gmail.readonly",
                  "gmail.send",
                  "gmail.readonly",
                  "full access",
                ]}
              />
            </Field>
            <Field label="state (optional)">
              <TextInput
                value={state}
                onChange={(e) => setState(e.target.value)}
              />
            </Field>
          </>
        }
      />
      <AICopyBlock aiKey="google-auth" showToast={showToast} />
    </EndpointCard>
  );
}

function OutlookEndpoint({ showToast }) {
  const snippets = {
    cURL: `curl -X POST https://api.nexuscale.ai/v2/auth/outlook \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "redirect_uri": "https://yourapp.com/auth/callback",
    "tenant": "common",
    "permissions": ["Mail.Send", "Mail.Read"]
  }'`,
  };

  return (
    <EndpointCard
      method="POST"
      path="/auth/outlook"
      desc="Initiate Outlook/Microsoft OAuth"
    >
      <p className="text-[13px] text-nxs-secondary leading-relaxed mb-5">
        Connects a Microsoft/Outlook account via MSAL OAuth 2.0. Supports
        personal, business, and shared mailboxes. Permissions requested are
        minimal by default (send + read).
      </p>
      <ParamTable
        params={[
          {
            name: "redirect_uri",
            type: "string",
            required: true,
            desc: "Your OAuth callback URL.",
          },
          {
            name: "tenant",
            type: "string",
            required: false,
            desc: 'Microsoft tenant ID. Use "common" for personal accounts.',
          },
          {
            name: "permissions",
            type: "array",
            required: false,
            desc: 'MS Graph scopes. Default: ["Mail.Send","Mail.Read"]',
          },
        ]}
      />
      <CodeBlock
        snippets={snippets}
        aiKey="outlook-auth"
        onCopyAI={(k) => showToast("Copied for AI!")}
      />
    </EndpointCard>
  );
}

function LinkedInEndpoint({ showToast }) {
  const snippets = {
    cURL: `curl -X POST https://api.nexuscale.ai/v2/auth/linkedin \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -d '{
    "li_at_cookie": "AQEDATxxxxxxxxxxxxxxxx",
    "label": "john.smith@company.com",
    "proxy_region": "us-east-1"
  }'`,
  };

  return (
    <EndpointCard
      method="POST"
      path="/auth/linkedin"
      desc="Connect LinkedIn account for outreach"
    >
      <p className="text-[13px] text-nxs-secondary leading-relaxed mb-5">
        Connects a LinkedIn account to enable automated messaging, connection
        requests, and profile data access. Uses Nexuscale's managed LinkedIn
        infrastructure — no browser automation required.
      </p>
      <ParamTable
        params={[
          {
            name: "li_at_cookie",
            type: "string",
            required: true,
            desc: "LinkedIn session cookie (li_at). Extract from browser DevTools.",
          },
          {
            name: "label",
            type: "string",
            required: false,
            desc: "Friendly name for this LinkedIn account.",
          },
          {
            name: "proxy_region",
            type: "string",
            required: false,
            desc: "Region for outbound requests. E.g. us-east-1",
          },
        ]}
      />
      <CodeBlock
        snippets={snippets}
        aiKey="linkedin-auth"
        onCopyAI={() => showToast("Copied for AI!")}
      />
    </EndpointCard>
  );
}

function AccountsEndpoint({ showToast }) {
  const snippets = {
    cURL: `curl https://api.nexuscale.ai/v2/auth/accounts \\
  -H "Authorization: Bearer YOUR_API_KEY"`,
  };

  return (
    <EndpointCard
      method="GET"
      path="/auth/accounts"
      desc="List all connected accounts"
    >
      <p className="text-[13px] text-nxs-secondary leading-relaxed mb-5">
        Returns all connected accounts (Google, Outlook, LinkedIn) for your API
        key, including connection health, last sync timestamp, and message
        quotas.
      </p>
      <CodeBlock snippets={snippets} />
    </EndpointCard>
  );
}
