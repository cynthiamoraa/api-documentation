import { useRef, useEffect } from "react";
import { useKeyboardTrap } from "../../hooks/useKeyboardTrap";
import { DNS_RECORDS } from "../../constants/data";

export  function Modal({ open, onClose }) {
  const dialogRef = useRef(null);
  useKeyboardTrap(dialogRef, open, onClose);

  // Lock body scroll
  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;

  return (
    /* Backdrop */
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 animate-fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="presentation"
    >
      {/* Dialog */}
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="dns-modal-title"
        className="relative w-full max-w-2xl mx-4 bg-nxs-panel border border-nxs-border rounded-xl shadow-[0_24px_64px_rgba(0,0,0,0.7)] animate-slide-up overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-nxs-border">
          <div>
            <p className="text-[11px] font-mono text-nxs-muted uppercase tracking-widest mb-1">
              Add these four records to your DNS provider.
            </p>
            <h2
              id="dns-modal-title"
              className="text-base font-semibold text-nxs-text"
            >
              Email delivery won't work until they're live.
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close DNS setup modal"
            className="w-8 h-8 flex items-center justify-center rounded-lg text-nxs-muted
                       hover:text-nxs-text hover:bg-nxs-card transition-colors duration-150"
          >
            ✕
          </button>
        </div>

        {/* DNS Record Grid */}
        <div className="p-6 grid grid-cols-2 gap-3">
          {DNS_RECORDS.map((rec) => (
            <DnsCard key={rec.note} rec={rec} />
          ))}
        </div>

        {/* Propagation note */}
        <div className="mx-6 mb-4 p-4 rounded-lg bg-nxs-deep border border-nxs-border">
          <p className="text-[11px] font-semibold text-nxs-secondary mb-1">
            ⏱ Propagation time
          </p>
          <p className="text-[12px] text-nxs-muted leading-relaxed">
            DNS changes can take up to{" "}
            <span className="text-nxs-amber font-semibold">48 hours</span> to
            propagate worldwide. You may start seeing results right away.
          </p>
        </div>

        {/* Verification strip */}
        <div className="mx-6 mb-6 rounded-lg border border-nxs-border overflow-hidden">
          <div className="px-4 py-3 bg-nxs-deep border-b border-nxs-border">
            <span className="text-[11px] font-mono text-nxs-muted uppercase tracking-widest">
              ✓ Verify Records
            </span>
          </div>
          <div className="grid grid-cols-2 gap-0">
            {DNS_RECORDS.map((rec) => (
              <div
                key={rec.note + "-v"}
                className="flex items-center gap-3 px-4 py-3 border-b border-r border-nxs-border last:border-b-0"
              >
                <StatusDot status={rec.status} />
                <div>
                  <p className="text-[12px] text-nxs-text font-medium">
                    {rec.note}
                  </p>
                  <p className="text-[10px] text-nxs-muted font-mono">
                    {rec.type} on {rec.host}
                  </p>
                </div>
                <span
                  className={`ml-auto text-[10px] font-mono ${
                    rec.status === "verified"
                      ? "text-nxs-green"
                      : "text-nxs-amber"
                  }`}
                >
                  {rec.status === "verified" ? "✓ Found" : "⏳ Pending"}
                </span>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-2 px-4 py-3 bg-[#34d39912]">
            <span className="text-nxs-green text-sm">✓</span>
            <p className="text-[12px] text-nxs-green font-medium">
              All records verified — your domain is ready to send and receive
            </p>
          </div>
        </div>

        {/* Check Now button */}
        <div className="px-6 pb-6 flex justify-end">
          <button
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold
                       bg-[#6366f14d] border border-nxs-accent text-nxs-accent
                       hover:bg-[#6366f133] transition-colors duration-150"
          >
            Check Now →
          </button>
        </div>
      </div>
    </div>
  );
}

function DnsCard({ rec }) {
  return (
    <div className="bg-nxs-card border border-nxs-border rounded-lg p-4">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-[10px] font-mono font-bold text-nxs-amber bg-[#fbbf2415] px-2 py-0.5 rounded">
          {rec.type}
        </span>
        <span className="text-[10px] font-mono text-nxs-muted">
          {rec.note.toUpperCase()}
        </span>
        <span className="ml-auto text-[10px] font-mono text-nxs-muted">
          TTL {rec.ttl}
        </span>
      </div>
      <p
        className="text-[11px] font-mono text-nxs-secondary leading-relaxed truncate"
        title={rec.value}
      >
        {rec.value}
      </p>
      <div className="flex items-center justify-between mt-3">
        <span className="text-[10px] font-mono text-nxs-muted">
          Host: {rec.host}
        </span>
        <button
          onClick={() =>
            navigator.clipboard.writeText(rec.value).catch(() => {})
          }
          className="text-[10px] font-mono text-nxs-accent hover:text-nxs-indigo transition-colors"
        >
          Copy
        </button>
      </div>
    </div>
  );
}

function StatusDot({ status }) {
  return (
    <span
      className={`w-2 h-2 rounded-full flex-shrink-0 ${
        status === "verified"
          ? "bg-nxs-green shadow-[0_0_6px_#34d399]"
          : "bg-nxs-amber shadow-[0_0_6px_#fbbf24]"
      }`}
    />
  );
}
