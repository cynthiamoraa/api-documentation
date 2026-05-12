function randId(prefix = "", len = 8) {
  return (
    prefix +
    Math.random()
      .toString(36)
      .slice(2, 2 + len)
      .toUpperCase()
  );
}

function isoNow(offsetMs = 0) {
  return new Date(Date.now() + offsetMs).toISOString();
}

export const SIMULATORS = {
  "google-auth": ({ redirect, state }) => ({
    status: "ok",
    redirect_url: `https://accounts.google.com/o/oauth2/auth?client_id=nexuscale&state=${state}&redirect_uri=${encodeURIComponent(
      redirect
    )}`,
    expires_in: 300,
    connection_id: randId("conn_g_"),
  }),

  "outlook-auth": ({ redirect, tenant }) => ({
    status: "ok",
    redirect_url: `https://login.microsoftonline.com/${tenant}/oauth2/v2.0/authorize?client_id=nexuscale&redirect_uri=${encodeURIComponent(
      redirect
    )}`,
    expires_in: 300,
    connection_id: randId("conn_ms_"),
  }),

  "linkedin-auth": ({ label }) => ({
    status: "connected",
    account_id: randId("li_acc_"),
    label: label || "My LinkedIn",
    proxy_region: "us-east-1",
    connected_at: isoNow(),
  }),

  "create-mailbox": ({ domain, username, plan }) => {
    const limits = { starter: 50, growth: 150, scale: 500 };
    return {
      mailbox_id: randId("mbx_"),
      address: `${username}@${domain}`,
      status: "active",
      plan,
      warmup_started: true,
      daily_send_limit: limits[plan] ?? 150,
      created_at: isoNow(),
    };
  },

  "send-email": ({ to, subject }) => ({
    message_id: randId("msg_"),
    status: "queued",
    to,
    subject,
    estimated_delivery: isoNow(30000),
  }),

  "li-message": ({ profileUrl }) => {
    const slug = profileUrl.split("/in/")[1]?.replace(/\//g, "") || "unknown";
    return {
      message_id: randId("lim_"),
      status: "queued",
      recipient: slug,
      estimated_send: isoNow(60000),
      daily_remaining: Math.floor(Math.random() * 40) + 40,
    };
  },

  "enrich-profile": ({ linkedinUrl }) => {
    const slug = linkedinUrl.split("/in/")[1]?.replace(/\//g, "") || "user";
    const name = slug
      .split("-")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ");
    const confidence = Number((Math.random() * 0.14 + 0.82).toFixed(2));
    return {
      profile_id: randId("pro_"),
      name,
      headline: "VP Sales @ TechCorp | ex-Salesforce",
      bio: "Passionate about building high-performing sales teams...",
      email: { value: `${slug.split("-")[0]}@techcorp.io`, confidence },
      company: { name: "TechCorp", role: "VP Sales", since: "2022-03" },
      posts: [
        {
          text: "AI is changing how we approach outreach...",
          likes: 342,
          date: "2025-05-28",
        },
      ],
      credits_used: 1,
    };
  },

  "leads-search": ({ jobTitles, industry, location }) => ({
    total: Math.floor(Math.random() * 3000000) + 500000,
    page: 1,
    results: [
      {
        name: "Sarah Jones",
        title: jobTitles[0] ?? "VP Sales",
        company: "TechCorp",
        email: "sarah@techcorp.io",
      },
      {
        name: "Alex Chen",
        title: jobTitles[0] ?? "VP Sales",
        company: "GrowthOS",
        email: "alex@growthos.com",
      },
      {
        name: "Mike Roberts",
        title: jobTitles[0] ?? "VP Sales",
        company: "ScaleHQ",
        email: "mike@scalehq.co",
      },
    ],
    filters_applied: { job_titles: jobTitles, industry, location },
  }),

  "dns-verify": ({ domain }) => ({
    domain,
    overall_status: "partial",
    records: {
      mx: { status: "ok" },
      spf: { status: "ok" },
      dkim: { status: "ok" },
      dmarc: {
        status: "pending",
        message: "Record not found yet. DNS can take up to 48h to propagate.",
      },
    },
    checked_at: isoNow(),
  }),
};

export function runSimulator(key, params = {}) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const fn = SIMULATORS[key];
      resolve(fn ? fn(params) : { error: "No simulator for this endpoint" });
    }, 800 + Math.random() * 400);
  });
}
