export  function SectionHeader({ icon, title, subtitle }) {
  return (
    <div className="flex items-center gap-4 mb-8 pb-4 border-b border-nxs-border">
      <div
        className="w-10 h-10 rounded-lg flex items-center justify-center text-lg flex-shrink-0"
        style={{
          background: "rgba(99,102,241,0.15)",
          border: "1px solid rgba(99,102,241,0.25)",
        }}
      >
        {icon}
      </div>
      <div>
        <h2 className="text-[18px] font-semibold tracking-tight text-nxs-text">
          {title}
        </h2>
        <p className="text-[13px] text-nxs-secondary mt-0.5">{subtitle}</p>
      </div>
    </div>
  );
}
