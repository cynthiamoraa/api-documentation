import { useState } from "react";
import {SectionHeader} from "./SectionHeader";
import {EndpointCard} from "./EndpointCard";
import {ParamTable} from "../ui/ParamTable";
import {CodeBlock} from "../ui/CodeBlock";
import {TryPanel} from "../ui/TryPanel";
import {AICopyBlock} from "../ui/AICopyBlock";
import { Field, TextInput } from "../ui/Field";
import { runSimulator } from "../../utils/simulate";

export function LinkedInSection({ showToast }) {
  return (
    <div id="section-linkedin">
      <SectionHeader
        icon="💼"
        title="LinkedIn Outreach"
        subtitle="Send messages, fire connection requests, and read replies — all via API."
      />
      <MessageEndpoint showToast={showToast} />
      <ConnectEndpoint showToast={showToast} />
      <RepliesEndpoint showToast={showToast} />
    </div>
  );
}

function MessageEndpoint({ showToast }) {
  const [profileUrl, setProfileUrl] = useState(
    "https://linkedin.com/in/sarah-jones"
  );
  const [message, setMessage] = useState(
    "Hi {{first_name}}, loved your post on {{topic}}..."
  );
  const [sim, setSim] = useState({
    status: "idle",
    statusCode: "",
    response: null,
  });

  async function run() {
    setSim({ status: "loading", statusCode: "", response: null });
    const data = await runSimulator("li-message", { profileUrl });
    setSim({ status: "ok", statusCode: "200 OK", response: data });
  }

  const snippets = {
    cURL: `curl -X POST https://api.nexuscale.ai/v2/linkedin/message \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -d '{
    "account_id": "li_acc_01HXYZ",
    "to_profile_url": "https://linkedin.com/in/sarah-jones",
    "message": "Hi {{first_name}}, loved your post on {{topic}}...",
    "variables": { "first_name": "Sarah", "topic": "AI in sales" }
  }'`,
    "Node.js": `const result = await client.linkedin.sendMessage({
  account_id: 'li_acc_01HXYZ',
  to_profile_url: 'https://linkedin.com/in/sarah-jones',
  message: 'Hi {{first_name}}, loved your post on {{topic}}...',
  variables: { first_name: 'Sarah', topic: 'AI in sales' },
})`,
  };

  return (
    <EndpointCard
      method="POST"
      path="/linkedin/message"
      desc="Send a LinkedIn DM"
    >
      <p className="text-[13px] text-nxs-secondary leading-relaxed mb-5">
        Sends a LinkedIn direct message to a specified profile. Requires a
        connected LinkedIn account. Rate limits are enforced to protect account
        health (max 80 messages/day by default).
      </p>
      <ParamTable
        params={[
          {
            name: "account_id",
            type: "string",
            required: true,
            desc: "Your connected LinkedIn account ID.",
          },
          {
            name: "to_profile_url",
            type: "string",
            required: true,
            desc: "Target LinkedIn profile URL.",
          },
          {
            name: "message",
            type: "string",
            required: true,
            desc: "Message text. Max 2000 chars. Supports {{variables}}.",
          },
          {
            name: "variables",
            type: "object",
            required: false,
            desc: "Personalisation key-value pairs.",
          },
          {
            name: "send_after",
            type: "string",
            required: false,
            desc: "ISO datetime to schedule message.",
          },
        ]}
      />
      <CodeBlock
        snippets={snippets}
        aiKey="li-message"
        onCopyAI={() => showToast("Copied for AI!")}
      />
      <TryPanel
        endpointLabel="POST /linkedin/message"
        status={sim.status}
        statusCode={sim.statusCode}
        response={sim.response}
        onRun={run}
        fields={
          <>
            <Field label="to_profile_url">
              <TextInput
                value={profileUrl}
                onChange={(e) => setProfileUrl(e.target.value)}
              />
            </Field>
            <Field label="message">
              <TextInput
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </Field>
          </>
        }
      />
      <AICopyBlock aiKey="li-message" showToast={showToast} />
    </EndpointCard>
  );
}

function ConnectEndpoint({ showToast }) {
  const snippets = {
    cURL: `curl -X POST https://api.nexuscale.ai/v2/linkedin/connect \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -d '{
    "account_id": "li_acc_01HXYZ",
    "to_profile_url": "https://linkedin.com/in/alex-chen",
    "note": "Alex, we both work in B2B SaaS — would love to connect!",
    "follow_up_message": "Thanks for connecting! I wanted to ask about..."
  }'`,
  };

  return (
    <EndpointCard
      method="POST"
      path="/linkedin/connect"
      desc="Send a connection request"
    >
      <p className="text-[13px] text-nxs-secondary leading-relaxed mb-5">
        Sends a LinkedIn connection request with an optional personal note.
        Nexuscale staggers requests throughout the day to maintain natural
        sending patterns and protect your account.
      </p>
      <ParamTable
        params={[
          {
            name: "account_id",
            type: "string",
            required: true,
            desc: "Your connected LinkedIn account ID.",
          },
          {
            name: "to_profile_url",
            type: "string",
            required: true,
            desc: "Target profile URL.",
          },
          {
            name: "note",
            type: "string",
            required: false,
            desc: "Personal note (max 300 chars). Increases acceptance rate.",
          },
          {
            name: "follow_up_message",
            type: "string",
            required: false,
            desc: "Auto-send this message once request is accepted.",
          },
        ]}
      />
      <CodeBlock
        snippets={snippets}
        aiKey="li-connect"
        onCopyAI={() => showToast("Copied for AI!")}
      />
    </EndpointCard>
  );
}

function RepliesEndpoint({ showToast }) {
  const snippets = {
    cURL: `curl "https://api.nexuscale.ai/v2/linkedin/replies?status=unread&limit=20" \\
  -H "Authorization: Bearer YOUR_API_KEY"`,
  };

  return (
    <EndpointCard
      method="GET"
      path="/linkedin/replies"
      desc="Fetch conversation replies"
    >
      <p className="text-[13px] text-nxs-secondary leading-relaxed mb-5">
        Fetches new replies received on LinkedIn across all connected accounts.
        Optionally filter by account ID or date range.
      </p>
      <ParamTable
        params={[
          {
            name: "account_id",
            type: "string",
            required: false,
            desc: "Filter to a specific LinkedIn account.",
          },
          {
            name: "status",
            type: "string",
            required: false,
            desc: '"unread" · "all". Default: unread',
          },
          {
            name: "limit",
            type: "integer",
            required: false,
            desc: "Max results (1–100). Default: 20",
          },
          {
            name: "since",
            type: "string",
            required: false,
            desc: "ISO date — fetch replies after this timestamp.",
          },
        ]}
      />
      <CodeBlock snippets={snippets} />
    </EndpointCard>
  );
}
