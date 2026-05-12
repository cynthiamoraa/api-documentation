export  function Toast({ message }) {
  if (!message) return null;
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 right-6 z-[9999] animate-slide-up
                 bg-nxs-card border border-[#6366f14d] text-nxs-accent
                 text-xs font-mono px-5 py-3 rounded-lg shadow-2xl pointer-events-none"
    >
      {message}
    </div>
  );
}
