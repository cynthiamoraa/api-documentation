const STYLES = {
  GET: "bg-[#34d39922] text-nxs-green",
  POST: "bg-[#6366f122] text-nxs-indigo",
  DELETE: "bg-[#f8717122] text-nxs-red",
  PUT: "bg-[#fbbf2422] text-nxs-amber",
  PATCH: "bg-[#fbbf2422] text-nxs-amber",
};

export  function MethodBadge({ method }) {
  const cls = STYLES[method] ?? "bg-nxs-border text-nxs-secondary";
  return (
    <span
      className={`inline-flex items-center font-mono font-semibold tracking-wide rounded px-[6px] py-[2px] text-[9px] flex-shrink-0 ${cls}`}
    >
      {method}
    </span>
  );
}
