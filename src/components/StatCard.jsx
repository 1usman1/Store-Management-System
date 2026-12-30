export default function StatCard({ label, value, change, icon: Icon, note }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex items-start justify-between">
        <div><p className="text-sm font-medium text-slate-500">{label}</p><p className="mt-3 text-2xl font-bold tracking-tight text-slate-900">{value}</p></div>
        <div className="rounded-xl bg-slate-100 p-3 text-slate-600"><Icon size={19} /></div>
      </div>
      <div className="mt-4 flex items-center gap-2 text-xs"><span className="font-semibold text-emerald-600">{change}</span><span className="text-slate-400">{note}</span></div>
    </div>
  );
}
