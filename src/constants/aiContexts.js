// src/constants/aiContexts.js
// These plain-text snippets are copied to clipboard when the user clicks
// "Copy for AI". They give an LLM enough context to help integrate the endpoint.

const BASE =
  "Base URL: https://api.nexuscale.ai/v2\nAuth: Bearer token in Authorization header\n\n";

export const AI_CONTEXTS = {
  "google-auth":
    BASE +
    `POST /auth/google
Initiates Google OAuth 2.0 to connect a Gmail account.

Parameters:
  redirect_uri   string   required   Your callback URL after OAuth completes
  scopes         array    optional   Default: ["gmail.send","gmail.readonly"]
  state          string   optional   CSRF protection token
  workspace_id   string   optional   Attach to a specific workspace

Example:
curl -X POST https://api.nexuscale.ai/v2/auth/google \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"redirect_uri":"https://yourapp.com/cb","scopes":["gmail.send","gmail.readonly"]}'

Response: { "status": "ok", "redirect_url": "...", "connection_id": "conn_g_..." }`,

  "outlook-auth":
    BASE +
    `POST /auth/outlook
Connects a Microsoft/Outlook account via MSAL OAuth 2.0.

Parameters:
  redirect_uri   string   required
  tenant         string   optional   MS tenant ID. Use "common" for personal accounts
  permissions    array    optional   Default: ["Mail.Send","Mail.Read"]`,

  "linkedin-auth":
    BASE +
    `POST /auth/linkedin
Connects a LinkedIn account using session cookie.

Parameters:
  li_at_cookie   string   required   LinkedIn li_at session cookie from browser DevTools
  label          string   optional   Friendly name for this account
  proxy_region   string   optional   e.g. "us-east-1"`,

  "create-mailbox":
    BASE +
    `POST /email/mailbox
Provisions a new hosted mailbox on your verified domain.

Parameters:
  domain         string   required   Your verified domain (e.g. example.com)
  username       string   required   Mailbox prefix (e.g. john → john@example.com)
  display_name   string   optional   Sender display name
  plan           string   optional   starter | growth | scale. Default: starter
  warmup         boolean  optional   Auto-enable inbox warmup. Recommended.

Example:
curl -X POST https://api.nexuscale.ai/v2/email/mailbox \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -d '{"domain":"example.com","username":"john","plan":"growth","warmup":true}'`,

  "email-send":
    BASE +
    `POST /email/send
Sends email from a hosted Nexuscale mailbox.

Parameters:
  from_mailbox_id  string   required   ID of the sending mailbox
  to               string   required   Recipient email address
  subject          string   required
  body             string   required   Supports {{variable}} substitution
  body_type        string   optional   "text" | "html". Default: text
  variables        object   optional   Key-value pairs for template substitution
  schedule_at      string   optional   ISO 8601 datetime to schedule delivery`,

  "li-message":
    BASE +
    `POST /linkedin/message
Sends a LinkedIn direct message. Rate limit: 80 messages/day.

Parameters:
  account_id      string   required   Your connected LinkedIn account ID
  to_profile_url  string   required   Target LinkedIn profile URL
  message         string   required   Max 2000 chars. Supports {{variables}}
  variables       object   optional   Personalization key-value pairs
  send_after      string   optional   ISO datetime to schedule`,

  "li-connect":
    BASE +
    `POST /linkedin/connect
Sends a connection request with optional note.

Parameters:
  account_id      string   required
  to_profile_url  string   required
  note            string   optional   Up to 300 chars
  follow_up_message string optional  Auto-sent after connection accepted`,

  "enrich-profile":
    BASE +
    `POST /enrich/profile
Enriches a LinkedIn profile. Costs 1 credit per call.

Parameters:
  linkedin_url    string   required   LinkedIn profile URL
  fields          array    optional   bio, company, posts, email, phone, education. Default: all
  include_posts   boolean  optional   Include last 10 posts. Default: true
  include_email   boolean  optional   Attempt to find verified email

Returns: name, headline, company, email (with confidence score), posts, education`,

  "enrich-bulk":
    BASE +
    `POST /enrich/bulk
Bulk enrich up to 1000 LinkedIn profiles asynchronously.

Parameters:
  linkedin_urls   array    required   Up to 1000 profile URLs
  webhook_url     string   optional   Results posted here on completion
  fields          array    optional   Same as /enrich/profile`,

  "enrich-company":
    BASE +
    `GET /enrich/company?domain={domain}
Enriches a company by their domain name.

Returns: company size, industry, funding stage, tech stack, key contacts`,

  "leads-search":
    BASE +
    `POST /leads/search
Search 200M+ lead database. Costs 1 credit per exported lead.

Parameters:
  job_titles      array    optional   e.g. ["VP Sales","Head of Growth"]
  industries      array    optional   Industry names or NAICS codes
  company_size    object   optional   {"min": 50, "max": 500}
  locations       array    optional   City, state, or country
  keywords        array    optional   Free-text keyword filters
  has_email       boolean  optional   Only verified email leads
  has_linkedin    boolean  optional   Only leads with LinkedIn profile
  limit           integer  optional   1–100. Default: 25
  page            integer  optional   Pagination`,

  "dns-records":
    BASE +
    `GET /dns/records?domain={domain}
Returns all required DNS records for sending email with Nexuscale.
Includes: MX, SPF, DKIM, DMARC with per-record verification status.`,

  "dns-verify":
    BASE +
    `POST /dns/verify
Triggers a manual DNS verification pass for a domain.
Body: { "domain": "example.com" }
Returns per-record pass/fail with diagnostic messages.`,
};
