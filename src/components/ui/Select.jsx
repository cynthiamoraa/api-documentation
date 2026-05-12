function Select({ id, options, value, onChange }) {
  return (
    <select
      id={id}
      value={value}
      onChange={onChange}
      className="w-full rounded-lg px-3 py-[7px] text-[12px] font-mono outline-none"
      style={{
        background: C.bgPanel,
        border: `1px solid ${C.borderSubtle}`,
        color: C.textPrimary,
      }}
    >
      {options.map((o) => (
        <option key={o}>{o}</option>
      ))}
    </select>
  );
}
