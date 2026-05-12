import {SectionHeader} from "./SectionHeader";
import {EndpointCard} from "./EndpointCard";
import {ParamTable} from "../ui/ParamTable";
import {CodeBlock} from "../ui/CodeBlock";

export  function DomainsSection({ showToast }) {
  return (
    <div id="section-domains">
      <SectionHeader
        icon="🌐"
        title="Domain Management"
        subtitle="Search, purchase, and configure domains. Everything domain-related in a single API."
      />
      <SearchEndpoint />
      <BuyEndpoint />
      <ListEndpoint />
    </div>
  );
}

function SearchEndpoint() {
  const snippets = {
    cURL: `curl "https://api.nexuscale.ai/v2/domains/search?query=acmesales&tlds=.com,.io,.ai" \\
  -H "Authorization: Bearer YOUR_API_KEY"

# Response
{
  "results": [
    { "domain": "acmesales.com", "available": true,  "price_yearly": 12.99 },
    { "domain": "acmesales.io",  "available": false, "price_yearly": null  },
    { "domain": "acmesales.ai",  "available": true,  "price_yearly": 49.00 }
  ]
}`,
  };
  return (
    <EndpointCard
      method="GET"
      path="/domains/search"
      desc="Search domain availability & pricing"
    >
      <p className="text-[13px] text-nxs-secondary leading-relaxed mb-5">
        Checks availability and pricing for a domain name across all common
        TLDs. Returns ranked results by price, availability, and recommended use
        for cold email.
      </p>
      <ParamTable
        params={[
          {
            name: "query",
            type: "string",
            required: true,
            desc: "Domain name to search (e.g. acmesales).",
          },
          {
            name: "tlds",
            type: "array",
            required: false,
            desc: 'TLDs to check. Default: [".com",".io",".ai",".co"]',
          },
        ]}
      />
      <CodeBlock snippets={snippets} />
    </EndpointCard>
  );
}

function BuyEndpoint() {
  const snippets = {
    cURL: `curl -X POST https://api.nexuscale.ai/v2/domains/buy \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -d '{
    "domain": "acmesales.com",
    "years": 2,
    "auto_configure_email": true,
    "registrant": {
      "name": "John Smith",
      "email": "john@mycompany.com",
      "address": "123 Main St, San Francisco",
      "country": "US"
    }
  }'`,
  };
  return (
    <EndpointCard method="POST" path="/domains/buy" desc="Purchase a domain">
      <p className="text-[13px] text-nxs-secondary leading-relaxed mb-5">
        Registers a domain and optionally auto-configures DNS records for
        Nexuscale email. Billed at registry cost + 0% markup.
      </p>
      <ParamTable
        params={[
          {
            name: "domain",
            type: "string",
            required: true,
            desc: "Full domain to purchase (e.g. acmesales.com).",
          },
          {
            name: "years",
            type: "integer",
            required: false,
            desc: "Registration period. Default: 1",
          },
          {
            name: "auto_configure_email",
            type: "boolean",
            required: false,
            desc: "Auto-set up Nexuscale email DNS. Default: true",
          },
          {
            name: "auto_renew",
            type: "boolean",
            required: false,
            desc: "Auto-renew at expiry. Default: true",
          },
          {
            name: "registrant",
            type: "object",
            required: true,
            desc: "WHOIS info: name, email, address, country.",
          },
        ]}
      />
      <CodeBlock snippets={snippets} />
    </EndpointCard>
  );
}

function ListEndpoint() {
  const snippets = {
    cURL: `curl https://api.nexuscale.ai/v2/domains/list \\
  -H "Authorization: Bearer YOUR_API_KEY"`,
  };
  return (
    <EndpointCard
      method="GET"
      path="/domains/list"
      desc="List all owned domains"
    >
      <p className="text-[13px] text-nxs-secondary leading-relaxed mb-5">
        Returns all domains registered under your account with expiry dates, DNS
        status, and attached mailbox counts.
      </p>
      <CodeBlock snippets={snippets} />
    </EndpointCard>
  );
}
