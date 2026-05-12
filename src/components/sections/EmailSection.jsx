import { useState } from "react";
import {SectionHeader} from "./SectionHeader";
import {EndpointCard} from "./EndpointCard";
import {ParamTable} from "../ui/ParamTable";
import {CodeBlock} from "../ui/CodeBlock";
import {TryPanel} from "../ui/TryPanel";
import {AICopyBlock} from "../ui/AICopyBlock";
import { Field, TextInput, SelectInput } from "../ui/Field";
import { runSimulator } from "../../utils/simulate";

export  function EmailSection({ showToast }) {
  return (
    <div id="section-email">
      <SectionHeader
        icon="📬"
        title="Hosted Email (Nexuscale Mailboxes)"
        subtitle="Provision fully managed mailboxes on your domain — SPF, DKIM, and DMARC handled automatically."
      />
      <MailboxEndpoint showToast={showToast} />
      <SendEndpoint showToast={showToast} />
      <RepliesEndpoint showToast={showToast} />
      <MailboxesEndpoint showToast={showToast} />
      <DeleteMailboxEndpoint showToast={showToast} />
    </div>
  );
}

function MailboxEndpoint({ showToast }) {
  const [domain, setDomain] = useState("example.com");
  const [username, setUsername] = useState("john");
  const [plan, setPlan] = useState("growth");
  const [sim, setSim] = useState({
    status: "idle",
    statusCode: "",
    response: null,
  });

  async function run() {
    setSim({ status: "loading", statusCode: "", response: null });
    const data = await runSimulator("create-mailbox", {
      domain,
      username,
      plan,
    });
    setSim({ status: "ok", statusCode: "201 Created", response: data });
  }

  const snippets = {
    cURL: `curl -X POST https://api.nexuscale.ai/v2/email/mailbox \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -d '{
    "domain": "example.com",
    "username": "john",
    "display_name": "John Smith",
    "plan": "growth",
    "warmup": true
  }'`,
    "Node.js": `const { mailbox } = await client.email.createMailbox({
  domain: 'example.com',
  username: 'john',
  plan: 'growth',
  warmup: true,
})`,
  };

  return (
    <EndpointCard
      method="POST"
      path="/email/mailbox"
      desc="Create a new hosted mailbox"
    >
      <p className="text-[13px] text-nxs-secondary leading-relaxed mb-5">
        Provisions a new mailbox on your verified domain. The mailbox is
        immediately ready to send and receive email. Nexuscale handles SPF,
        DKIM, and DMARC automatically.
      </p>
      <ParamTable
        params={[
          {
            name: "domain",
            type: "string",
            required: true,
            desc: "Your verified domain (e.g. example.com).",
          },
          {
            name: "username",
            type: "string",
            required: true,
            desc: 'Mailbox prefix. E.g. "john" → john@example.com',
          },
          {
            name: "display_name",
            type: "string",
            required: false,
            desc: "Sender display name (e.g. John Smith).",
          },
          {
            name: "plan",
            type: "string",
            required: false,
            desc: "starter · growth · scale. Default: starter",
          },
          {
            name: "warmup",
            type: "boolean",
            required: false,
            desc: "Auto-enable inbox warmup sequence. Recommended for new mailboxes.",
          },
        ]}
      />
      <CodeBlock
        snippets={snippets}
        aiKey="create-mailbox"
        onCopyAI={() => showToast("Copied for AI!")}
      />
      <TryPanel
        endpointLabel="POST /email/mailbox"
        status={sim.status}
        statusCode={sim.statusCode}
        response={sim.response}
        onRun={run}
        fields={
          <>
            <Field label="domain">
              <TextInput
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
              />
            </Field>
            <Field label="username">
              <TextInput
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </Field>
            <Field label="plan">
              <SelectInput
                value={plan}
                onChange={(e) => setPlan(e.target.value)}
                options={["starter", "growth", "scale"]}
              />
            </Field>
          </>
        }
      />
      <AICopyBlock aiKey="create-mailbox" showToast={showToast} />
    </EndpointCard>
  );
}

function SendEndpoint({ showToast }) {
  const snippets = {
    cURL: `curl -X POST https://api.nexuscale.ai/v2/email/send \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -d '{
    "from_mailbox_id": "mbx_01HXYZ789",
    "to": "prospect@theirdomain.com",
    "subject": "Quick question, {{first_name}}",
    "body": "Hi {{first_name}}, saw you work at {{company}}...",
    "variables": { "first_name": "Sarah", "company": "Acme Corp" }
  }'`,
  };
  return (
    <EndpointCard
      method="POST"
      path="/email/send"
      desc="Send an email from a hosted mailbox"
    >
      <p className="text-[13px] text-nxs-secondary leading-relaxed mb-5">
        Sends a transactional or outreach email from any of your hosted
        mailboxes. Supports plain text, HTML, and template variables using{" "}
        {"{{double_braces}}"} syntax.
      </p>
      <ParamTable
        params={[
          {
            name: "from_mailbox_id",
            type: "string",
            required: true,
            desc: "ID of the sending mailbox.",
          },
          {
            name: "to",
            type: "string",
            required: true,
            desc: "Recipient email address.",
          },
          {
            name: "subject",
            type: "string",
            required: true,
            desc: "Email subject line. Supports {{variables}}.",
          },
          {
            name: "body",
            type: "string",
            required: true,
            desc: "Email body. Supports {{variables}} for personalisation.",
          },
          {
            name: "body_type",
            type: "string",
            required: false,
            desc: '"text" or "html". Default: text',
          },
          {
            name: "variables",
            type: "object",
            required: false,
            desc: "Key-value pairs to inject into subject and body.",
          },
          {
            name: "schedule_at",
            type: "string",
            required: false,
            desc: "ISO 8601 datetime to schedule delivery.",
          },
        ]}
      />
      <CodeBlock
        snippets={snippets}
        aiKey="send-email"
        onCopyAI={() => showToast("Copied for AI!")}
      />
    </EndpointCard>
  );
}

function RepliesEndpoint({ showToast }) {
  const snippets = {
    cURL: `curl "https://api.nexuscale.ai/v2/email/replies?status=unread&limit=10" \\
  -H "Authorization: Bearer YOUR_API_KEY"`,
  };
  return (
    <EndpointCard
      method="GET"
      path="/email/replies"
      desc="Fetch incoming replies"
    >
      <p className="text-[13px] text-nxs-secondary leading-relaxed mb-5">
        Fetches replies received by your hosted mailboxes. Filter by mailbox,
        date range, or reply status (unread, replied, archived).
      </p>
      <ParamTable
        params={[
          {
            name: "mailbox_id",
            type: "string",
            required: false,
            desc: "Filter to a specific mailbox.",
          },
          {
            name: "status",
            type: "string",
            required: false,
            desc: '"unread" · "replied" · "all"',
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
            desc: "ISO date — fetch replies after this date.",
          },
        ]}
      />
      <CodeBlock snippets={snippets} />
    </EndpointCard>
  );
}

function MailboxesEndpoint({ showToast }) {
  const snippets = {
    cURL: `curl https://api.nexuscale.ai/v2/email/mailboxes \\
  -H "Authorization: Bearer YOUR_API_KEY"`,
  };
  return (
    <EndpointCard
      method="GET"
      path="/email/mailboxes"
      desc="List all hosted mailboxes"
    >
      <p className="text-[13px] text-nxs-secondary leading-relaxed mb-5">
        Returns all mailboxes under your account with status, plan, warmup
        progress, and daily send limits.
      </p>
      <CodeBlock snippets={snippets} />
    </EndpointCard>
  );
}

function DeleteMailboxEndpoint({ showToast }) {
  const snippets = {
    cURL: `curl -X DELETE https://api.nexuscale.ai/v2/email/mailbox \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -d '{ "mailbox_id": "mbx_01HXYZ789" }'`,
  };
  return (
    <EndpointCard
      method="DELETE"
      path="/email/mailbox"
      desc="Delete a hosted mailbox"
    >
      <p className="text-[13px] text-nxs-secondary leading-relaxed mb-5">
        Permanently deletes a hosted mailbox. All emails and settings are
        removed immediately. This action cannot be undone.
      </p>
      <ParamTable
        params={[
          {
            name: "mailbox_id",
            type: "string",
            required: true,
            desc: "ID of the mailbox to delete.",
          },
        ]}
      />
      <CodeBlock snippets={snippets} />
    </EndpointCard>
  );
}
