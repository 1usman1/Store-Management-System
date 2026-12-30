import { memo, useMemo } from "react";
import { Activity, ArrowUpRight, Boxes, DollarSign, ShoppingBag, Users } from "lucide-react";
import { useStore } from "../context/StoreContext";
import PageHeader from "../components/PageHeader";
import StatCard from "../components/StatCard";
import DataTable from "../components/DataTable";
import StatusBadge from "../components/StatusBadge";

const money = (amount) => `${amount.toLocaleString()} AFN`;

const Dashboard = memo(function Dashboard() {
  const data = useStore();
  const maxSales = Math.max(1, ...(data.monthlySales.length ? data.monthlySales : [{month:"No data",amount:0}]).map((item) => Number(item.amount)));
  const recentSales = useMemo(() => data.sales.slice(0, 5), [data.sales]);
  if (data.loading) return <div className="p-8 text-sm text-slate-500">Loading store data...</div>;
  if (data.error) return <div className="rounded-xl bg-red-50 p-5 text-sm text-red-700">Could not load database: {data.error}</div>;

  const columns = [
    { key: "id", label: "Order ID" },
    { key: "customer", label: "Customer" },
    { key: "date", label: "Date" },
    { key: "total", label: "Amount", render: (row) => <span className="font-semibold text-slate-800">{money(row.total)}</span> },
    { key: "status", label: "Status", render: (row) => <StatusBadge status={row.status} /> },
  ];

  return (
    <>
      <PageHeader title="Dashboard" description="Here's what's happening with your store today."
        action={<button className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-700"> <ArrowUpRight size={16} /> View reports</button>} />
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total revenue" value={money(Number(data.stats.totalRevenue || 0))} change={`+${0}%`} note="vs. last month" icon={DollarSign} />
        <StatCard label="Total orders" value={Number(data.stats.totalOrders || 0).toLocaleString()} change={`+${0}%`} note="vs. last month" icon={ShoppingBag} />
        <StatCard label="Total products" value={Number(data.stats.totalProducts || 0).toLocaleString()} change="Catalog" note="items registered" icon={Boxes} />
        <StatCard label="Low stock items" value={Number(data.stats.lowStockItems || 0).toLocaleString()} change="Attention" note="restock soon" icon={Activity} />
      </section>

      <section className="mt-6 grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
          <div className="flex items-center justify-between"><div><h2 className="font-semibold text-slate-900">Sales overview</h2><p className="mt-1 text-xs text-slate-400">Monthly revenue · 2026</p></div><span className="rounded-lg bg-slate-50 px-3 py-1.5 text-xs text-slate-500">This year</span></div>
          <div className="mt-8 flex h-56 items-end gap-2 sm:gap-3">
            {(data.monthlySales.length ? data.monthlySales : []).map((item) => <div key={item.month} className="group flex h-full flex-1 flex-col items-center justify-end gap-2">
              <div className="relative flex w-full flex-1 items-end">
                <div title={money(item.amount)} style={{ height: `${(item.amount / maxSales) * 100}%` }} className="w-full rounded-t-md bg-slate-800 transition hover:bg-blue-600" />
              </div>
              <span className="text-[10px] text-slate-400 sm:text-xs">{item.month}</span>
            </div>)}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
          <div className="flex items-center justify-between"><div><h2 className="font-semibold text-slate-900">Inventory alerts</h2><p className="mt-1 text-xs text-slate-400">Products that need attention</p></div><Boxes size={19} className="text-slate-400" /></div>
          <div className="mt-5 space-y-4">
            {data.products.filter((product) => Number(product.stock) <= 10).slice(0, 4).map((product) => (
              <div key={product.id} className="flex items-center justify-between gap-3 border-b border-slate-50 pb-4 last:border-0">
                <div><p className="text-sm font-medium text-slate-800">{product.name}</p><p className="mt-1 text-xs text-slate-400">{product.category}</p></div>
                <div className="text-right"><p className="text-sm font-semibold text-amber-600">{product.stock} left</p><p className="text-[11px] text-slate-400">Low stock</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="flex items-center justify-between px-5 py-5 sm:px-6"><div><h2 className="font-semibold text-slate-900">Recent transactions</h2><p className="mt-1 text-xs text-slate-400">Latest activity from your store</p></div><Users size={19} className="text-slate-400" /></div>
        <DataTable columns={columns} rows={recentSales} />
      </section>
    </>
  );
});

export default Dashboard;
