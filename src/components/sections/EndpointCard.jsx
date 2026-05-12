import { useState } from "react";
import {MethodBadge} from "../ui/MethodBadge";

export  function EndpointCard({ method, path, desc, children }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className={`mb-5 rounded-xl overflow-hidden border border-nxs-border transition-shadow duration-200 ${
        open ? "shadow-[0_0_20px_rgba(99,102,241,0.08)]" : ""
      }`}
      style={{ backgroundColor: "#222228" }}
    >
      {/* Clickable header */}
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className={`w-full flex items-center gap-3 px-5 py-4 text-left transition-colors duration-150 cursor-pointer
          ${
            open
              ? "bg-nxs-card border-b border-nxs-border"
              : "hover:bg-nxs-card"
          }`}
      >
        <MethodBadge method={method} />
        <span className="font-mono text-[13px] text-nxs-text">{path}</span>
        <span className="ml-auto text-[12px] text-nxs-muted truncate max-w-[220px]">
          {desc}
        </span>
        <span
          className="ml-2 text-[10px] text-nxs-muted flex-shrink-0 transition-transform duration-200"
          style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)" }}
        >
          ▼
        </span>
      </button>

      {/* Body */}
      {open && (
        <div className="p-5 bg-nxs-panel animate-slide-up">{children}</div>
      )}
    </div>
  );
}
