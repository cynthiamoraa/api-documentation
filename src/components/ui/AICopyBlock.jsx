import  {copyToClipboard } from "../../utils/clipboard";
import  {AI_CONTEXT}  from "../../constants/data";

export  function AICopyBlock({ aiKey, showToast }) {
  async function handleCopy() {
    const text =
      AI_CONTEXT[aiKey] ?? `Nexuscale API — see https://docs.nexuscale.ai`;
    await copyToClipboard(text);
    showToast("Copied for AI — paste into Claude, ChatGPT, or any model!");
  }

  return (
    <div className="mt-4 rounded-lg p-4 bg-nxs-deep border-l-[3px] border-nxs-accent border">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-[11px] font-mono font-semibold uppercase tracking-widest text-nxs-accent">
          ✦ Copy for AI
        </span>
      </div>
      <p className="text-[12px] text-nxs-secondary leading-relaxed mb-3">
        Paste this into Claude, ChatGPT, or any AI model to get help integrating
        this endpoint into your app.
      </p>
      <button
        onClick={handleCopy}
        className="inline-flex items-center gap-2 text-[11px] font-mono px-4 py-2 rounded-[6px]
                   cursor-pointer border border-[#6366f14d] bg-[#6366f122] text-nxs-accent
                   hover:bg-[#6366f14d] transition-all duration-150"
      >
        ⎘ Copy full endpoint context for AI ↗
      </button>
    </div>
  );
}
