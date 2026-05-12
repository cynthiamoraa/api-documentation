import { useState } from "react";
import { tokenize } from "../../utils/highlight";
import { copyToClipboard } from "../../utils/clipboard";

const LANG_TABS = ["cURL", "Node.js", "Python"];

/**
 * Multi-tab code block with safe syntax highlighting.
 * `snippets` = { cURL: string, 'Node.js': string, Python: string }
 * At minimum pass `snippets.cURL`.
 */
export  function CodeBlock({ snippets, aiKey, onCopyAI }) {
  const tabs = Object.keys(snippets).filter((k) => snippets[k]);
  const [active, setActive] = useState(tabs[0] ?? "cURL");
  const [copied, setCopied] = useState(false);

  const code = snippets[active] ?? "";

  async function handleCopy() {
    await copyToClipboard(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div className="rounded-lg overflow-hidden border border-nxs-border">
      {/* Tab bar */}
      {tabs.length > 1 && (
        <div className="flex border-b border-nxs-border bg-nxs-deep">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActive(tab)}
              className={`px-4 py-2 text-xs font-mono transition-colors duration-150 border-b-2 -mb-px
                ${
                  active === tab
                    ? "text-nxs-accent border-nxs-accent"
                    : "text-nxs-muted border-transparent hover:text-nxs-secondary"
                }`}
            >
              {tab}
            </button>
          ))}
        </div>
      )}

      {/* Code area */}
      <div className="relative group">
        <pre className="bg-nxs-deep px-5 py-4 text-xs leading-[1.75] overflow-x-auto font-mono text-nxs-secondary whitespace-pre">
          {tokenize(code).map((seg, i) =>
            seg.cls ? (
              <span key={i} className={seg.cls}>
                {seg.text}
              </span>
            ) : (
              <span key={i}>{seg.text}</span>
            )
          )}
        </pre>

        {/* Action buttons — visible on hover */}
        <div className="absolute top-2.5 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
          <button
            onClick={handleCopy}
            className="text-[11px] font-mono px-2.5 py-1 rounded border border-nxs-border
                       bg-nxs-panel text-nxs-muted hover:text-nxs-text hover:border-[#6366f14d]
                       transition-all duration-150"
          >
            {copied ? "✓ copied" : "⎘ copy"}
          </button>

          {aiKey && onCopyAI && (
            <button
              onClick={() => onCopyAI(aiKey)}
              className="text-[11px] font-mono px-2.5 py-1 rounded border border-[#6366f14d]
                         bg-[#6366f122] text-nxs-accent hover:bg-[#6366f14d]
                         transition-all duration-150"
            >
              ✦ copy for AI
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
