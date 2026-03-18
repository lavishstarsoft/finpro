"use client";

import { useEffect, useState } from "react";
import {
  Plus, Trash2, Save, CheckCircle, Loader2,
  Pencil, X, Star, RefreshCw, MessageSquareQuote,
} from "lucide-react";

type Testimonial = {
  _id: string;
  name: string;
  initials: string;
  color: string;
  rating: number;
  review: string;
  date: string;
  order: number;
};

const COLOR_OPTIONS = [
  { value: "bg-brand-blue", label: "Brand Blue" },
  { value: "bg-amber-500", label: "Amber" },
  { value: "bg-emerald-500", label: "Emerald" },
  { value: "bg-brand-indigo", label: "Indigo" },
  { value: "bg-rose-500", label: "Rose" },
  { value: "bg-purple-500", label: "Purple" },
];

export default function TestimonialDashboardPage() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);

  // Form state
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: "",
    initials: "",
    color: "bg-brand-blue",
    rating: 5,
    review: "",
    date: new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "long", year: "numeric" }),
  });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const loadTestimonials = () => {
    setLoading(true);
    fetch("/api/testimonials")
      .then((r) => r.json())
      .then((data) => { setTestimonials(Array.isArray(data) ? data : []); setLoading(false); })
      .catch(() => setLoading(false));
  };

  useEffect(() => { loadTestimonials(); }, []);

  const handleSave = async () => {
    if (!form.name.trim() || !form.review.trim()) return;
    setSaving(true);
    setSaved(false);

    if (editingId) {
      await fetch(`/api/testimonials/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    } else {
      await fetch("/api/testimonials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    }

    setSaving(false);
    setSaved(true);
    setShowForm(false);
    setEditingId(null);
    setForm({
      name: "", initials: "", color: "bg-brand-blue", rating: 5, review: "",
      date: new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "long", year: "numeric" })
    });
    loadTestimonials();
    setTimeout(() => setSaved(false), 3000);
  };

  const handleEdit = (t: Testimonial) => {
    setEditingId(t._id);
    setForm({
      name: t.name,
      initials: t.initials,
      color: t.color,
      rating: t.rating,
      review: t.review,
      date: t.date,
    });
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Delete testimonial from ${name}?`)) return;
    await fetch(`/api/testimonials/${id}`, { method: "DELETE" });
    setTestimonials((prev) => prev.filter((t) => t._id !== id));
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingId(null);
    setForm({
      name: "", initials: "", color: "bg-brand-blue", rating: 5, review: "",
      date: new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "long", year: "numeric" })
    });
  };

  const generateInitials = (name: string) => {
    return name.split(" ").map(n => n[0]).join("").substring(0, 2).toUpperCase();
  };

  const inputClass = "w-full bg-white border border-gray-200 rounded-lg px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-[#0073aa] focus:ring-1 focus:ring-[#0073aa]/20 transition-colors";

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Testimonials</h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage client reviews displayed on the website ({testimonials.length} total)
          </p>
        </div>
        <div className="flex gap-2">
          <button onClick={loadTestimonials} className="p-2 rounded-lg border border-gray-200 text-gray-500 hover:text-[#0073aa] hover:border-[#0073aa]/30 transition-colors">
            <RefreshCw className="w-4 h-4" />
          </button>
          <button
            onClick={() => { setShowForm(true); setEditingId(null); setForm({ name: "", initials: "", color: "bg-brand-blue", rating: 5, review: "", date: new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "long", year: "numeric" }) }); }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#0073aa] hover:bg-[#005a87] text-white text-sm font-medium rounded-sm transition-colors"
          >
            <Plus className="w-4 h-4" /> Add Testimonial
          </button>
        </div>
      </div>

      {/* Success toast */}
      {saved && (
        <div className="mb-5 flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 text-sm rounded-lg px-4 py-3">
          <CheckCircle className="w-4 h-4" />
          Testimonial {editingId ? "updated" : "added"} successfully.
        </div>
      )}

      {/* Add / Edit Form */}
      {showForm && (
        <div className="bg-white rounded-lg border border-gray-200 p-5 mb-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-sm font-semibold text-gray-900">
              {editingId ? "Edit Testimonial" : "Add New Testimonial"}
            </h2>
            <button onClick={handleCancel} className="p-1 text-gray-400 hover:text-gray-600">
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Client Name *</label>
              <input
                value={form.name}
                onChange={(e) => {
                  const name = e.target.value;
                  setForm({ ...form, name, initials: generateInitials(name) });
                }}
                placeholder="e.g. Rajesh Kumar"
                className={inputClass}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Initials</label>
                <input
                  value={form.initials}
                  onChange={(e) => setForm({ ...form, initials: e.target.value.substring(0, 2).toUpperCase() })}
                  placeholder="e.g. RK"
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Date</label>
                <input
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  placeholder="e.g. 12 January 2026"
                  className={inputClass}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Avatar Color</label>
              <select
                value={form.color}
                onChange={(e) => setForm({ ...form, color: e.target.value })}
                className={inputClass}
              >
                {COLOR_OPTIONS.map((c) => (
                  <option key={c.value} value={c.value}>{c.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Rating</label>
              <select
                value={form.rating}
                onChange={(e) => setForm({ ...form, rating: Number(e.target.value) })}
                className={inputClass}
              >
                {[5, 4, 3, 2, 1].map((r) => (
                  <option key={r} value={r}>{r} Stars</option>
                ))}
              </select>
            </div>
          </div>

          <div className="mb-5">
            <label className="block text-xs font-medium text-gray-600 mb-1">Review Text *</label>
            <textarea
              value={form.review}
              onChange={(e) => setForm({ ...form, review: e.target.value })}
              placeholder="What did the client say?"
              rows={4}
              className={`${inputClass} resize-none`}
            />
          </div>

          <div className="flex gap-2">
            <button
              onClick={handleSave}
              disabled={saving || !form.name.trim() || !form.review.trim()}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0073aa] hover:bg-[#005a87] disabled:opacity-60 text-white text-sm font-medium rounded-sm transition-colors"
            >
              {saving ? (
                <><Loader2 className="w-4 h-4 animate-spin" /> Saving...</>
              ) : (
                <><Save className="w-4 h-4" /> {editingId ? "Update" : "Add Testimonial"}</>
              )}
            </button>
            <button onClick={handleCancel} className="px-4 py-2.5 text-sm text-gray-600 hover:text-gray-900 transition-colors">
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Testimonials list */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {loading ? (
          <div className="col-span-full flex items-center justify-center h-40 bg-white rounded-lg border border-gray-100">
            <div className="w-7 h-7 border-4 border-[#0073aa] border-t-transparent rounded-full animate-spin" />
          </div>
        ) : testimonials.length === 0 ? (
          <div className="col-span-full bg-white rounded-lg border border-gray-100 p-12 text-center">
            <MessageSquareQuote className="w-10 h-10 text-gray-200 mx-auto mb-3" />
            <p className="text-sm text-gray-400">No testimonials found</p>
          </div>
        ) : (
          testimonials.map((t) => (
            <div key={t._id} className="bg-white rounded-lg border border-gray-200 p-5 flex flex-col">
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full ${t.color || 'bg-gray-200'} flex items-center justify-center shrink-0`}>
                    <span className="text-white font-bold text-sm">{t.initials}</span>
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-gray-900 leading-tight">{t.name}</h3>
                    <div className="flex items-center gap-0.5 mt-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className={`w-3 h-3 ${i < t.rating ? "text-amber-400 fill-amber-400" : "text-gray-200 fill-gray-200"}`} />
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0 bg-gray-50 rounded-lg p-0.5">
                  <button onClick={() => handleEdit(t)} className="p-1.5 rounded-md text-gray-400 hover:text-[#0073aa] hover:bg-blue-50 transition-colors" title="Edit">
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button onClick={() => handleDelete(t._id, t.name)} className="p-1.5 rounded-md text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors" title="Delete">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed italic flex-1 mb-3">
                "{t.review}"
              </p>
              <div className="text-xs text-gray-400 mt-auto border-t border-gray-100 pt-3">
                {t.date}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
