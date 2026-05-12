// src/components/ui/FormPrimitives.jsx
import { C } from "../../constants/colors";

export function Field({ label, children }) {
  return (
    <div className="mb-3">
      <label
        className="block text-[11px] font-mono mb-1"
        style={{ color: C.textMuted }}
      >
        {label}
      </label>
      {children}
    </div>
  );
}

export function Input({ id, value, onChange, placeholder, defaultValue }) {
  return (
    <input
      id={id}
      value={value}
      defaultValue={defaultValue}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full rounded-lg px-3 py-[7px] text-[12px] font-mono outline-none transition-all duration-150"
      style={{
        background: C.bgPanel,
        border: `1px solid ${C.border}`,
        color: C.textPrimary,
      }}
      onFocus={(e) => (e.target.style.borderColor = C.accentDim)}
      onBlur={(e) => (e.target.style.borderColor = C.border)}
    />
  );
}

export function Select({ id, options, value, onChange }) {
  return (
    <select
      id={id}
      value={value}
      onChange={onChange}
      className="w-full rounded-lg px-3 py-[7px] text-[12px] font-mono outline-none cursor-pointer"
      style={{
        background: C.bgPanel,
        border: `1px solid ${C.border}`,
        color: C.textPrimary,
      }}
      onFocus={(e) => (e.target.style.borderColor = C.accentDim)}
      onBlur={(e) => (e.target.style.borderColor = C.border)}
    >
      {options.map((o) => {
        const val = typeof o === "string" ? o : o.value;
        const label = typeof o === "string" ? o : o.label;
        return (
          <option key={val} value={val}>
            {label}
          </option>
        );
      })}
    </select>
  );
}
