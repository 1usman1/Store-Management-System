import { memo } from "react";
import PageHeader from "../components/PageHeader";
import DataTable from "../components/DataTable";
import StatusBadge from "../components/StatusBadge";
import { useStore } from "../context/StoreContext";

const Inventory=memo(function Inventory(){
 const {products,loading}=useStore(); const low=products.filter(p=>Number(p.stock)<=10);
 const columns=[{key:"id",label:"Product ID"},{key:"name",label:"Product",render:r=><span className="font-medium text-slate-800">{r.name}</span>},{key:"category",label:"Category"},{key:"stock",label:"Available units"},{key:"status",label:"Stock status",render:r=><StatusBadge status={Number(r.stock)<=10?"Low stock":"In stock"}/>}];
 return <><PageHeader title="Inventory" description="Monitor live stock levels."/><div className="mb-6 grid gap-4 sm:grid-cols-2"><div className="rounded-2xl border bg-white p-5"><p className="text-sm text-slate-500">Products tracked</p><p className="mt-2 text-2xl font-bold">{products.length}</p></div><div className="rounded-2xl border border-amber-100 bg-amber-50/60 p-5"><p className="text-sm text-amber-700">Items needing restock</p><p className="mt-2 text-2xl font-bold text-amber-800">{low.length}</p></div></div><div className="overflow-hidden rounded-2xl border bg-white"><div className="border-b p-5"><h2 className="font-semibold">Stock levels</h2></div>{loading?<p className="p-6">Loading...</p>:<DataTable columns={columns} rows={products}/>}</div></>;
});
export default Inventory;
