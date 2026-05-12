function Input({ id, defaultValue, value, onChange }) {
  return (
    <input
      id={id}
      defaultValue={defaultValue}
      value={value}
      onChange={onChange}
      className="w-full rounded-lg px-3 py-[7px] text-[12px] font-mono outline-none transition-all duration-150"
      style={{
        background: C.bgPanel,
        border: `1px solid ${C.borderSubtle}`,
        color: C.textPrimary,
      }}
      onFocus={(e) => (e.target.style.borderColor = C.accentDim)}
      onBlur={(e) => (e.target.style.borderColor = C.borderSubtle)}
    />
  );
}
