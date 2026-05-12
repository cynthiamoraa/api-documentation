export const CATEGORIES = [
  { id: "all", label: "All APIs", dot: "#6366f1", count: 23 },
  { id: "uptime", label: "Status & Uptime", dot: "#22d3ee", count: 2 },
  { id: "connect", label: "Account Connections", dot: "#34d399", count: 4 },
  { id: "email", label: "Hosted Email", dot: "#818cf8", count: 5 },
  { id: "domains", label: "Domains", dot: "#fbbf24", count: 3 },
  { id: "linkedin", label: "LinkedIn", dot: "#60a5fa", count: 3 },
  { id: "enrichment", label: "Enrichment", dot: "#f472b6", count: 3 },
  { id: "leads", label: "Lead Database", dot: "#fb923c", count: 2 },
  { id: "dns", label: "DNS Setup", dot: "#a78bfa", count: 2 },
];

export const SECTIONS = [
  {id:'uptime',     label: 'Status & Uptime',      cat: 'uptime'},
  { id: 'connect',    label: 'Account Connections', cat: 'connect'    },
  { id: 'email',      label: 'Hosted Email',        cat: 'email'      },
  { id: 'domains',    label: 'Domains',             cat: 'domains'    },
  { id: 'linkedin',   label: 'LinkedIn',            cat: 'linkedin'   },
  { id: 'enrichment', label: 'Enrichment',          cat: 'enrichment' },
  { id: 'leads',      label: 'Lead Database',       cat: 'leads'      },
  { id: 'dns',        label: 'DNS Setup',           cat: 'dns'        },
]

export const NAV_ENDPOINTS = [
  { method: "GET", path: "/status", cat: "uptime" },
  { method: "GET", path: "/status/history", cat: "uptime" },
  { method: "POST", path: "/auth/google", section: "connect", cat: "connect" },
  { method: "POST", path: "/auth/outlook", section: "connect", cat: "connect" },
  {
    method: "POST",
    path: "/auth/linkedin",
    section: "connect",
    cat: "connect",
  },
  { method: "GET", path: "/auth/accounts", section: "connect", cat: "connect" },
  { method: "POST", path: "/email/mailbox", section: "email", cat: "email" },
  { method: "POST", path: "/email/send", section: "email", cat: "email" },
  { method: "GET", path: "/email/replies", section: "email", cat: "email" },
  { method: "GET", path: "/email/mailboxes", section: "email", cat: "email" },
  { method: "DELETE", path: "/email/mailbox", section: "email", cat: "email" },
  {
    method: "GET",
    path: "/domains/search",
    section: "domains",
    cat: "domains",
  },
  { method: "POST", path: "/domains/buy", section: "domains", cat: "domains" },
  { method: "GET", path: "/domains/list", section: "domains", cat: "domains" },
  {
    method: "POST",
    path: "/linkedin/message",
    section: "linkedin",
    cat: "linkedin",
  },
  {
    method: "POST",
    path: "/linkedin/connect",
    section: "linkedin",
    cat: "linkedin",
  },
  {
    method: "GET",
    path: "/linkedin/replies",
    section: "linkedin",
    cat: "linkedin",
  },
  {
    method: "POST",
    path: "/enrich/profile",
    section: "enrichment",
    cat: "enrichment",
  },
  {
    method: "POST",
    path: "/enrich/bulk",
    section: "enrichment",
    cat: "enrichment",
  },
  {
    method: "GET",
    path: "/enrich/company",
    section: "enrichment",
    cat: "enrichment",
  },
  { method: "POST", path: "/leads/search", section: "leads", cat: "leads" },
  { method: "POST", path: "/leads/export", section: "leads", cat: "leads" },
  { method: "GET", path: "/dns/records", section: "dns", cat: "dns" },
  { method: "POST", path: "/dns/verify", section: "dns", cat: "dns" },
];

export const DNS_RECORDS = [
  { type: 'MX',  host: '@',              value: 'mail.nexuscale.ai',                              ttl: '3600', note: 'Inbound routing',   status: 'verified' },
  { type: 'TXT', host: '@',              value: 'v=spf1 include:spf.nexuscale.ai ~all',            ttl: '3600', note: 'SPF — sender policy', status: 'verified' },
  { type: 'TXT', host: 'nxs._domainkey',value: 'v=DKIM1; k=rsa; p=MIGfMA0GCSqGSIb3DQEBA...',    ttl: '3600', note: 'DKIM — signing key',  status: 'verified' },
  { type: 'TXT', host: '_dmarc',         value: 'v=DMARC1; p=quarantine; rua=mailto:dmarc@nexuscale.ai', ttl: '3600', note: 'DMARC — reporting', status: 'pending' },
]

export const MOCK_LEADS = [
  { init: 'SJ', name: 'Sarah Jones',  role: 'VP Sales',           company: 'TechCorp'    },
  { init: 'AC', name: 'Alex Chen',    role: 'Head of Growth',     company: 'GrowthOS'    },
  { init: 'MR', name: 'Mike Roberts', role: 'VP Sales',           company: 'ScaleHQ'     },
  { init: 'PK', name: 'Priya Kumar',  role: 'Head of Growth',     company: 'DataFlow Inc' },
  { init: 'JL', name: 'James Liu',    role: 'Founder',            company: 'LaunchBase'  },
  { init: 'EB', name: 'Emily Brown',  role: 'Marketing Director', company: 'Nexus Digital'},
  { init: 'TM', name: 'Tom Mitchell', role: 'CTO',                company: 'BuildFast'   },
  { init: 'AW', name: 'Anna Walsh',   role: 'VP Sales',           company: 'Orbit SaaS'  },
]

export const AI_CONTEXT = {
  'google-auth': `Nexuscale API — POST /auth/google\nBase URL: https://api.nexuscale.ai/v2\nAuth: Bearer token\n\nInitiates Google OAuth 2.0 to connect a Gmail account.\nParams:\n- redirect_uri (string, required): OAuth callback URL\n- scopes (array, optional): Default ["gmail.send","gmail.readonly"]\n- state (string, optional): CSRF token\n- workspace_id (string, optional)\n\ncurl -X POST https://api.nexuscale.ai/v2/auth/google -H "Authorization: Bearer YOUR_KEY" -d '{"redirect_uri":"https://yourapp.com/cb"}'`,
  'outlook-auth': `Nexuscale API — POST /auth/outlook\nConnects Microsoft/Outlook via MSAL OAuth 2.0.\nParams: redirect_uri (required), tenant (optional, default "common"), permissions (optional, default ["Mail.Send","Mail.Read"])`,
  'linkedin-auth': `Nexuscale API — POST /auth/linkedin\nConnects LinkedIn for outreach.\nParams: li_at_cookie (required), label (optional), proxy_region (optional)`,
  'create-mailbox': `Nexuscale API — POST /email/mailbox\nCreates hosted mailbox on your domain.\nParams: domain (required), username (required), display_name (optional), plan (starter/growth/scale), warmup (boolean)`,
  'send-email': `Nexuscale API — POST /email/send\nSends email from hosted mailbox.\nParams: from_mailbox_id (required), to (required), subject (required), body (required, supports {{vars}}), body_type (text/html), variables (object), schedule_at (ISO datetime)`,
  'domain-search': `Nexuscale API — GET /domains/search\nChecks domain availability and pricing.\nParams: query (required), tlds (optional, default [".com",".io",".ai",".co"])`,
  'buy-domain': `Nexuscale API — POST /domains/buy\nPurchases a domain with optional Nexuscale email DNS setup.\nParams: domain (required), years (optional), auto_configure_email (boolean), auto_renew (boolean), registrant (required: name, email, address, country)`,
  'li-message': `Nexuscale API — POST /linkedin/message\nSends LinkedIn DM. Limit: 80/day.\nParams: account_id (required), to_profile_url (required), message (required, max 2000 chars, supports {{vars}}), variables (optional), send_after (optional ISO)`,
  'li-connect': `Nexuscale API — POST /linkedin/connect\nSends LinkedIn connection request.\nParams: account_id (required), to_profile_url (required), note (optional, max 300 chars), follow_up_message (optional)`,
  'enrich-profile': `Nexuscale API — POST /enrich/profile\nEnriches LinkedIn profile: bio, company, email, phone, posts.\nParams: linkedin_url (required), fields (optional), include_posts (boolean), include_email (boolean). Cost: 1 credit.`,
  'bulk-enrich': `Nexuscale API — POST /enrich/bulk\nBulk enrich up to 1000 LinkedIn profiles async.\nParams: linkedin_urls (array, max 1000), webhook_url (optional), fields (optional)`,
  'leads-search': `Nexuscale API — POST /leads/search\nSearches 200M+ lead database.\nFilters: job_titles, industries, company_size ({min,max}), locations, keywords, has_email, has_linkedin\nPagination: limit (1-100), page. Cost: 1 credit/exported lead.`,
  'dns-verify': `Nexuscale API — POST /dns/verify\nTriggers DNS verification for a domain. Checks MX, SPF, DKIM, DMARC.\nParam: domain (required). Returns per-record pass/fail with diagnostics.`,
}