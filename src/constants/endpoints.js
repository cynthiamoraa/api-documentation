// src/constants/endpoints.js

export const CATEGORIES = [
  { id: "all", label: "All APIs", count: 23 },
  { id: "uptime", label: "Status & Uptime", count: 2 },
  { id: "connect", label: "Account Connections", count: 4 },
  { id: "email", label: "Hosted Email", count: 3 },
  { id: "domains", label: "Domains", count: 3 },
  { id: "linkedin", label: "LinkedIn", count: 3 },
  { id: "enrichment", label: "Enrichment", count: 3 },
  { id: "leads", label: "Lead Database", count: 2 },
  { id: "dns", label: "DNS Setup", count: 2 },
];

export const NAV_ITEMS = [
  { method: "GET", path: "/status", cat: "uptime" },
  { method: "GET", path: "/status/history", cat: "uptime" },
  { method: "POST", path: "/auth/google", cat: "connect" },
  { method: "POST", path: "/auth/outlook", cat: "connect" },
  { method: "POST", path: "/auth/linkedin", cat: "connect" },
  { method: "GET", path: "/auth/accounts", cat: "connect" },
  { method: "POST", path: "/email/mailbox", cat: "email" },
  { method: "POST", path: "/email/send", cat: "email" },
  { method: "GET", path: "/email/replies", cat: "email" },
  { method: "GET", path: "/domains/search", cat: "domains" },
  { method: "POST", path: "/domains/buy", cat: "domains" },
  { method: "GET", path: "/domains/list", cat: "domains" },
  { method: "POST", path: "/linkedin/message", cat: "linkedin" },
  { method: "POST", path: "/linkedin/connect", cat: "linkedin" },
  { method: "GET", path: "/linkedin/replies", cat: "linkedin" },
  { method: "POST", path: "/enrich/profile", cat: "enrichment" },
  { method: "POST", path: "/enrich/bulk", cat: "enrichment" },
  { method: "GET", path: "/enrich/company", cat: "enrichment" },
  { method: "POST", path: "/leads/search", cat: "leads" },
  { method: "POST", path: "/leads/export", cat: "leads" },
  { method: "GET", path: "/dns/records", cat: "dns" },
  { method: "POST", path: "/dns/verify", cat: "dns" },
];

// Maps category id → DOM section id
export const SECTION_MAP = {
  uptime: "uptime",
  connect: "connect",
  email: "email",
  domains: "domains",
  linkedin: "linkedin",
  enrichment: "enrichment",
  leads: "leads",
  dns: "dns",
};
