"use client";

import { useEffect, useState } from "react";
import { AlertCircle, CheckCircle, Clock, Trash2, RefreshCw, Mail, Phone, MessageSquare } from "lucide-react";

type Contact = {
  _id: string; name: string; email: string; phone?: string;
  service?: string; message: string; status: string; createdAt: string;
};

const STATUS_OPTIONS = ["new", "contacted", "done"];

function statusBadge(status: string) {
  if (status === "new") return <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full bg-blue-50 text-blue-600"><AlertCircle className="w-3 h-3" />New</span>;
  if (status === "contacted") return <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full bg-amber-50 text-amber-600"><Clock className="w-3 h-3" />Contacted</span>;
  return <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full bg-green-50 text-green-600"><CheckCircle className="w-3 h-3" />Done</span>;
}

export default function ContactsPage() {
  const [items, setItems] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  const load = () => {
    setLoading(true);
    fetch("/api/contacts").then(r => r.json()).then(data => { setItems(Array.isArray(data) ? data : []); setLoading(false); }).catch(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const updateStatus = async (id: string, status: string) => {
    await fetch(`/api/contacts/${id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status }) });
    setItems(prev => prev.map(c => c._id === id ? { ...c, status } : c));
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete cheyyalani sure ga?")) return;
    await fetch(`/api/contacts/${id}`, { method: "DELETE" });
    setItems(prev => prev.filter(c => c._id !== id));
  };

  const filtered = filter === "all" ? items : items.filter(c => c.status === filter);

  return (
    <div>
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-brand-navy">Contact Enquiries</h1>
          <p className="text-sm text-gray-500 mt-1">{items.filter(c => c.status === "new").length} new · {items.length} total</p>
        </div>
        <button onClick={load} className="p-2 rounded-lg border border-gray-200 text-gray-500 hover:text-brand-blue hover:border-brand-blue/30 transition-colors">
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      {/* Filter pills */}
      <div className="flex gap-2 mb-5 flex-wrap">
        {["all", ...STATUS_OPTIONS].map(s => (
          <button key={s} onClick={() => setFilter(s)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all capitalize ${filter === s ? "bg-brand-navy text-white border-brand-navy" : "bg-white text-gray-600 border-gray-200 hover:border-brand-blue/30"}`}>
            {s === "all" ? `All (${items.length})` : `${s} (${items.filter(c => c.status === s).length})`}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {loading ? (
          <div className="flex items-center justify-center h-40 bg-white rounded-2xl border border-gray-100">
            <div className="w-7 h-7 border-4 border-brand-blue border-t-transparent rounded-full animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center text-sm text-gray-400">No enquiries found</div>
        ) : filtered.map((c) => (
          <div key={c._id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 flex-wrap mb-2">
                  <h3 className="text-sm font-bold text-brand-navy">{c.name}</h3>
                  {statusBadge(c.status)}
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-1">
                  <span className="inline-flex items-center gap-1.5 text-xs text-gray-500"><Mail className="w-3.5 h-3.5" />{c.email}</span>
                  {c.phone && <span className="inline-flex items-center gap-1.5 text-xs text-gray-500"><Phone className="w-3.5 h-3.5" />{c.phone}</span>}
                  {c.service && <span className="text-xs text-brand-blue font-semibold">{c.service}</span>}
                </div>
                {c.message && (
                  <div className="mt-2 flex gap-1.5">
                    <MessageSquare className="w-3.5 h-3.5 text-gray-400 shrink-0 mt-0.5" />
                    <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">{c.message}</p>
                  </div>
                )}
                <p className="text-[11px] text-gray-400 mt-2">{new Date(c.createdAt).toLocaleString("en-IN")}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <select
                  value={c.status}
                  onChange={(e) => updateStatus(c._id, e.target.value)}
                  className="text-xs border border-gray-200 rounded-lg px-2 py-1.5 text-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-blue/20 bg-white"
                >
                  {STATUS_OPTIONS.map(s => <option key={s} value={s} className="capitalize">{s}</option>)}
                </select>
                <button onClick={() => handleDelete(c._id)} className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
