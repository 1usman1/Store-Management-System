export default function DataTable({ columns, rows, emptyMessage = "No records found." }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[620px] text-left text-sm">
        <thead><tr className="border-b border-slate-100 text-xs font-semibold uppercase tracking-wide text-slate-400">
          {columns.map((column) => <th key={column.key} className="px-5 py-4">{column.label}</th>)}
        </tr></thead>
        <tbody>
          {rows.length ? rows.map((row) => <tr key={row.id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/70">
            {columns.map((column) => <td key={column.key} className="px-5 py-4 text-slate-600">{column.render ? column.render(row) : row[column.key]}</td>)}
          </tr>) : <tr><td colSpan={columns.length} className="px-5 py-10 text-center text-slate-400">{emptyMessage}</td></tr>}
        </tbody>
      </table>
    </div>
  );
}
