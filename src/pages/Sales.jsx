import { memo, useState } from "react";
import { Plus, X } from "lucide-react";
import PageHeader from "../components/PageHeader";
import DataTable from "../components/DataTable";
import StatusBadge from "../components/StatusBadge";
import { useStore } from "../context/StoreContext";

const money=n=>`${Number(n||0).toLocaleString()} AFN`;
const Sales=memo(function Sales(){
 const {sales,customers,products,request,loading}=useStore();
 const [open,setOpen]=useState(false); const [message,setMessage]=useState("");
 const [form,setForm]=useState({customer_id:"",sale_date:new Date().toISOString().slice(0,10),product_id:"",quantity:1});
 const create=async e=>{e.preventDefault();try{await request("sales","POST",{customer_id:Number(form.customer_id),sale_date:form.sale_date,items:[{product_id:Number(form.product_id),quantity:Number(form.quantity)}]});setOpen(false);setMessage("Sale recorded and stock updated.");}catch(err){setMessage(err.message)}};
 const changeStatus=async(s,status)=>{try{await request("sales","PUT",{status},s.id);setMessage("Sale status updated. Note: stock is not adjusted when changing a status.");}catch(err){setMessage(err.message)}};
 const total=sales.reduce((sum,s)=>sum+(s.status==="Completed"?Number(s.total):0),0);
 const columns=[{key:"id",label:"Sale ID"},{key:"customer",label:"Customer"},{key:"date",label:"Date"},{key:"items",label:"Items"},{key:"total",label:"Total",render:r=><span className="font-semibold">{money(r.total)}</span>},{key:"status",label:"Status",render:r=><StatusBadge status={r.status}/>},{key:"actions",label:"Update status",render:r=><select value={r.status} onChange={e=>changeStatus(r,e.target.value)} className="rounded-lg border border-slate-200 p-2 text-xs"><option>Completed</option><option>Pending</option><option>Cancelled</option></select>}];
 return <><PageHeader title="Sales" description="Record transactions and review sales history." action={<button onClick={()=>setOpen(true)} className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm text-white"><Plus size={16}/> New sale</button>}/>
 {message&&<p className="mb-4 rounded-lg bg-slate-100 p-3 text-sm">{message}</p>}
 {open&&<form onSubmit={create} className="mb-5 grid gap-3 rounded-2xl border bg-white p-5 sm:grid-cols-2"><div className="flex justify-between sm:col-span-2"><h2 className="font-semibold">Record a sale</h2><button type="button" onClick={()=>setOpen(false)}><X size={18}/></button></div>
 <label className="text-sm">Customer<select required value={form.customer_id} onChange={e=>setForm({...form,customer_id:e.target.value})} className="mt-1 w-full rounded-lg border p-2.5"><option value="">Select customer</option>{customers.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select></label>
 <label className="text-sm">Date<input required type="date" value={form.sale_date} onChange={e=>setForm({...form,sale_date:e.target.value})} className="mt-1 w-full rounded-lg border p-2.5"/></label>
 <label className="text-sm">Product<select required value={form.product_id} onChange={e=>setForm({...form,product_id:e.target.value})} className="mt-1 w-full rounded-lg border p-2.5"><option value="">Select product</option>{products.map(p=><option key={p.id} value={p.id}>{p.name} — {p.stock} available</option>)}</select></label>
 <label className="text-sm">Quantity<input required min="1" type="number" value={form.quantity} onChange={e=>setForm({...form,quantity:e.target.value})} className="mt-1 w-full rounded-lg border p-2.5"/></label>
 <p className="text-xs text-slate-500 sm:col-span-2">This simple form records one product per sale. Stock is reduced automatically for completed sales.</p><button className="w-fit rounded-lg bg-slate-900 px-4 py-2 text-sm text-white">Save sale</button></form>}
 <div className="mb-6 grid gap-4 sm:grid-cols-2"><div className="rounded-2xl border bg-white p-5"><p className="text-sm text-slate-500">Recorded transactions</p><p className="mt-2 text-2xl font-bold">{sales.length}</p></div><div className="rounded-2xl border bg-white p-5"><p className="text-sm text-slate-500">Completed sales value</p><p className="mt-2 text-2xl font-bold">{money(total)}</p></div></div>
 <div className="overflow-hidden rounded-2xl border bg-white"><div className="border-b p-5"><h2 className="font-semibold">All transactions</h2></div>{loading?<p className="p-6">Loading...</p>:<DataTable columns={columns} rows={sales}/>}</div></>;
});
export default Sales;
