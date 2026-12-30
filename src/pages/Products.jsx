import { memo, useMemo, useState } from "react";
import { Pencil, Plus, Search, Trash2, X } from "lucide-react";
import PageHeader from "../components/PageHeader";
import DataTable from "../components/DataTable";
import StatusBadge from "../components/StatusBadge";
import { useStore } from "../context/StoreContext";

const money = (n) => `${Number(n || 0).toLocaleString()} AFN`;
const empty = { name: "", category: "", price: "", stock: "" };

const Products = memo(function Products() {
  const { products, request, loading } = useStore();
  const [search, setSearch] = useState("");
  const [form, setForm] = useState(empty);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState("");
  const filtered = useMemo(() => products.filter(p => `${p.name} ${p.category} ${p.id}`.toLowerCase().includes(search.toLowerCase())), [products, search]);

  const save = async (e) => {
    e.preventDefault(); setMessage("");
    try {
      await request("products", editing ? "PUT" : "POST", { ...form, price: Number(form.price), stock: Number(form.stock) }, editing);
      setShowForm(false); setEditing(null); setForm(empty); setMessage("Product saved successfully.");
    } catch (err) { setMessage(err.message); }
  };
  const edit = (p) => { setEditing(p.id); setForm({ name:p.name, category:p.category, price:p.price, stock:p.stock }); setShowForm(true); };
  const remove = async (p) => {
    if (!confirm(`Delete ${p.name}?`)) return;
    try { await request("products","DELETE",null,p.id); setMessage("Product deleted."); } catch(err) { setMessage(err.message); }
  };
  const columns = [
    { key:"id", label:"ID" }, { key:"name", label:"Product", render:r=><span className="font-medium text-slate-800">{r.name}</span> },
    { key:"category",label:"Category" }, { key:"price",label:"Price",render:r=>money(r.price) }, { key:"stock",label:"Stock" },
    { key:"status",label:"Status",render:r=><StatusBadge status={Number(r.stock)<=10?"Low stock":"In stock"}/> },
    { key:"actions",label:"Actions",render:r=><div className="flex gap-2"><button onClick={()=>edit(r)} className="rounded-lg p-2 hover:bg-slate-100" title="Edit"><Pencil size={16}/></button><button onClick={()=>remove(r)} className="rounded-lg p-2 text-red-600 hover:bg-red-50" title="Delete"><Trash2 size={16}/></button></div> }
  ];
  return <><PageHeader title="Products" description="Create, view, update and delete products." action={<button onClick={()=>{setEditing(null);setForm(empty);setShowForm(true)}} className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-medium text-white"><Plus size={16}/> Add product</button>}/>
    {message && <p className="mb-4 rounded-lg bg-slate-100 p-3 text-sm">{message}</p>}
    {showForm && <form onSubmit={save} className="mb-5 grid gap-3 rounded-2xl border border-slate-200 bg-white p-5 sm:grid-cols-2">
      <div className="flex items-center justify-between sm:col-span-2"><h2 className="font-semibold">{editing?"Edit product":"New product"}</h2><button type="button" onClick={()=>setShowForm(false)}><X size={18}/></button></div>
      {[["name","Product name","text"],["category","Category","text"],["price","Price (AFN)","number"],["stock","Stock quantity","number"]].map(([key,label,type])=><label key={key} className="text-sm text-slate-600">{label}<input required min={type==="number"?0:undefined} step={key==="price"?"0.01":"1"} type={type} value={form[key]} onChange={e=>setForm({...form,[key]:e.target.value})} className="mt-1 w-full rounded-lg border border-slate-200 p-2.5 outline-none focus:border-slate-500"/></label>)}
      <div className="flex gap-2 sm:col-span-2"><button className="rounded-lg bg-slate-900 px-4 py-2 text-sm text-white">Save product</button><button type="button" onClick={()=>setShowForm(false)} className="rounded-lg border px-4 py-2 text-sm">Cancel</button></div>
    </form>}
    <div className="rounded-2xl border border-slate-200 bg-white"><div className="flex flex-col gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between"><div><h2 className="font-semibold">All products</h2><p className="mt-1 text-xs text-slate-400">{filtered.length} products</p></div><div className="relative"><Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search products..." className="w-full rounded-xl border border-slate-200 py-2.5 pl-9 pr-3 text-sm sm:w-64"/></div></div>{loading?<p className="p-6 text-sm text-slate-500">Loading...</p>:<DataTable columns={columns} rows={filtered}/>}</div>
  </>;
});
export default Products;
