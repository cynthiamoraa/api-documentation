/** Labelled field wrapper */
export function Field({ label, children }) {
  return (
    <div className="mb-3">
      <label className="block text-[11px] font-mono text-nxs-muted mb-1">
        {label}
      </label>
      {children}
    </div>
  );
}

const inputBase =
  "w-full bg-nxs-panel border border-nxs-border rounded-[6px] px-3 py-[7px] " +
  "text-nxs-text font-mono text-[12px] outline-none " +
  "focus:border-[#6366f14d] transition-colors duration-150";

export function TextInput({ value, onChange, placeholder }) {
  return (
    <input
      type="text"
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className={inputBase}
    />
  );
}

export function SelectInput({ value, onChange, options }) {
  return (
    <select
      value={value}
      onChange={onChange}
      className={inputBase + " pr-8 cursor-pointer"}
    >
      {options.map((o) => (
        <option key={o.value ?? o} value={o.value ?? o}>
          {o.label ?? o}
        </option>
      ))}
    </select>
  );
}
