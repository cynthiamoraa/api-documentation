/**
 * @param {{ name, type, required, desc }[]} params
 */
export  function ParamTable({ params }) {
  return (
    <div className="mb-6">
      <p className="text-[10px] font-mono font-semibold uppercase tracking-widest text-nxs-muted mb-2">
        Request Parameters
      </p>
      <div className="rounded-lg overflow-hidden border border-nxs-border">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-nxs-deep">
              {["Parameter", "Type", "Required", "Description"].map((h) => (
                <th
                  key={h}
                  className="text-left text-[11px] font-mono font-medium text-nxs-muted
                             px-3 py-2 border-b border-nxs-border"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {params.map((p, i) => (
              <tr
                key={p.name + i}
                className="border-b border-nxs-border last:border-b-0 hover:bg-nxs-card/40 transition-colors"
              >
                <td className="px-3 py-2 font-mono text-[12px] text-nxs-accent align-top">
                  {p.name}
                </td>
                <td className="px-3 py-2 font-mono text-[11px] text-nxs-amber align-top">
                  {p.type}
                </td>
                <td className="px-3 py-2 text-[10px] font-semibold align-top">
                  {p.required ? (
                    <span className="text-nxs-red">required</span>
                  ) : (
                    <span className="text-nxs-muted">optional</span>
                  )}
                </td>
                <td className="px-3 py-2 text-[12px] text-nxs-secondary leading-relaxed align-top">
                  {p.desc}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
