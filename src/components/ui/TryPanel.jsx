/**
 * TryPanel — interactive request simulator.
 *
 * Props:
 *   endpointLabel  string        e.g. "POST /auth/google"
 *   fields         ReactNode     form fields to render
 *   onRun          () => void    called when Run is clicked
 *   status         'idle'|'loading'|'ok'|'error'
 *   statusCode     string        e.g. "200 OK"
 *   response       object|null   JSON to display
 */
export  function TryPanel({
  endpointLabel,
  fields,
  onRun,
  status,
  statusCode,
  response,
}) {
  return (
    <div className="mt-4 rounded-xl overflow-hidden border border-nxs-border">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3 bg-nxs-card border-b border-nxs-border">
        <span
          className={`w-2 h-2 rounded-full flex-shrink-0 ${
            status === "loading"
              ? "bg-nxs-amber animate-pulse-text"
              : status === "error"
              ? "bg-nxs-red"
              : "bg-nxs-green shadow-[0_0_6px_#34d399]"
          }`}
        />
        <span className="text-[12px] font-mono text-nxs-secondary">
          Try it now — {endpointLabel}
        </span>
      </div>

      {/* Body: inputs | output */}
      <div className="grid grid-cols-1 md:grid-cols-2 bg-nxs-deep">
        {/* Left: inputs */}
        <div className="p-4 border-b md:border-b-0 md:border-r border-nxs-border">
          {fields}
          <button
            onClick={onRun}
            disabled={status === "loading"}
            className="w-full mt-2 py-2 rounded-[6px] text-[12px] font-mono font-semibold
                       tracking-wide cursor-pointer transition-all duration-150 active:scale-[0.98]
                       bg-[#6366f14d] border border-nxs-accent text-nxs-accent
                       hover:bg-[#6366f133] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {status === "loading" ? "⟳ Running..." : "▶ Run Request"}
          </button>
        </div>

        {/* Right: response */}
        <div className="p-4">
          {/* Status line */}
          <div className="flex items-center gap-2 mb-2 text-[11px] font-mono">
            {status === "idle" && (
              <span className="text-nxs-muted">Waiting for request…</span>
            )}
            {status === "loading" && (
              <span className="text-nxs-amber animate-pulse-text">
                ⟳ Sending request…
              </span>
            )}
            {status === "ok" && (
              <span className="text-nxs-green">{statusCode}</span>
            )}
            {status === "error" && (
              <span className="text-nxs-red">{statusCode}</span>
            )}
          </div>

          {/* JSON output */}
          <pre
            className="bg-nxs-panel border border-nxs-border rounded-[6px] p-3
                       font-mono text-[11.5px] text-nxs-secondary leading-[1.65]
                       max-h-56 overflow-y-auto whitespace-pre"
          >
            {status === "idle" && (
              <span className="text-nxs-muted italic">
                // Response will appear here
              </span>
            )}
            {status === "loading" && (
              <span className="text-nxs-muted animate-pulse-text">
                // Running request…
              </span>
            )}
            {(status === "ok" || status === "error") && response != null && (
              <JsonTokens data={response} />
            )}
          </pre>
        </div>
      </div>
    </div>
  );
}

/** Render a JS object as colourised JSON without dangerouslySetInnerHTML */
function JsonTokens({ data }) {
  const lines = JSON.stringify(data, null, 2).split("\n");
  return lines.map((line, i) => (
    <span key={i}>
      {tokenizeLine(line)}
      {i < lines.length - 1 ? "\n" : ""}
    </span>
  ));
}

function tokenizeLine(line) {
  // key:  "key":
  const keyMatch = line.match(/^(\s*)("[\w_]+")\s*:(.*)$/);
  if (keyMatch) {
    const [, indent, key, rest] = keyMatch;
    return (
      <>
        <span>{indent}</span>
        <span className="text-nxs-pink">{key}</span>
        <span>:</span>
        <ValueTokens text={rest} />
      </>
    );
  }
  return <ValueTokens text={line} />;
}

function ValueTokens({ text }) {
  // string
  if (/^\s*"/.test(text)) return <span className="text-nxs-green">{text}</span>;
  // number or bool
  if (/^\s*[\d.]+\s*,?\s*$/.test(text))
    return <span className="text-nxs-amber">{text}</span>;
  if (/^\s*(true|false|null)\s*,?\s*$/.test(text))
    return <span className="text-nxs-amber">{text}</span>;
  return <span>{text}</span>;
}
