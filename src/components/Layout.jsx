import { NavLink } from "react-router-dom";
import { LayoutDashboard, Package, ShoppingCart, Users, Boxes, Store, Menu, Search, Bell } from "lucide-react";
import { useCallback, useState } from "react";
import { storeData } from "../data/data";

const links = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/products", label: "Products", icon: Package },
  { to: "/sales", label: "Sales", icon: ShoppingCart },
  { to: "/customers", label: "Customers", icon: Users },
  { to: "/inventory", label: "Inventory", icon: Boxes },
];

export default function Layout({ children }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const openMobileMenu = useCallback(() => setMobileOpen(true), []);
  const closeMobileMenu = useCallback(() => setMobileOpen(false), []);

  return (
    <div className="min-h-screen bg-[#f7f8fa] text-slate-800">
      {mobileOpen && <button aria-label="Close menu" onClick={closeMobileMenu} className="fixed inset-0 z-30 bg-slate-950/30 lg:hidden" />}
      <aside className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-slate-200 bg-white transition-transform lg:translate-x-0 ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex h-20 items-center gap-3 border-b border-slate-100 px-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white"><Store size={20} /></div>
          <div><p className="font-semibold tracking-tight">{storeData.storeName}</p><p className="text-xs text-slate-400">Management panel</p></div>
        </div>
        <div className="px-4 pt-7">
          <p className="px-3 pb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">Workspace</p>
          <nav className="space-y-1">
            {links.map(({ to, label, icon: Icon, end }) => (
              <NavLink key={to} to={to} end={end} onClick={closeMobileMenu}
                className={({ isActive }) => `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${isActive ? "bg-slate-900 text-white shadow-sm" : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"}`}>
                <Icon size={18} strokeWidth={1.8} />{label}
              </NavLink>
            ))}
          </nav>
        </div>
        <div className="mt-auto p-5">
          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-sm font-semibold text-slate-800">Need a hand?</p>
            <p className="mt-1 text-xs leading-5 text-slate-500">Your store workspace is ready to manage.</p>
          </div>
          <p className="mt-5 text-center text-[11px] text-slate-400">Store Manager · v1.0</p>
        </div>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-20 items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur sm:px-8">
          <div className="flex items-center gap-3">
            <button onClick={openMobileMenu} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden"><Menu size={21} /></button>
            <div><p className="text-sm font-semibold">Store overview</p><p className="hidden text-xs text-slate-400 sm:block">Manage your business in one place</p></div>
          </div>
          <div className="flex items-center gap-2 sm:gap-4">
            <button className="hidden rounded-xl border border-slate-200 p-2.5 text-slate-500 hover:bg-slate-50 sm:block"><Search size={18} /></button>
            <button className="relative rounded-xl border border-slate-200 p-2.5 text-slate-500 hover:bg-slate-50"><Bell size={18} /><span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-blue-500" /></button>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-200 text-xs font-semibold text-slate-700">SM</div>
          </div>
        </header>
        <main className="mx-auto max-w-[1500px] p-4 sm:p-8">{children}</main>
      </div>
    </div>
  );
}
