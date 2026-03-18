"use client";

import { useEffect, useState } from "react";
import {
  Plus, Trash2, Save, CheckCircle, Loader2,
  Pencil, X, HelpCircle, RefreshCw, Settings2,
} from "lucide-react";

type Faq = {
  _id: string;
  category: string;
  question: string;
  answer: string;
  order: number;
};

type FaqCategory = {
  name: string;
  icon: string;
  color: string;
};

const ICON_OPTIONS = ["HelpCircle", "FileText", "Building2", "TrendingUp", "BookOpen", "Landmark", "Shield", "Globe", "Users", "Star"];
const COLOR_OPTIONS = ["blue", "sky", "indigo", "emerald", "amber", "rose", "purple", "teal", "orange", "gray"];

export default function FaqDashboardPage() {
  const [faqs, setFaqs] = useState<Faq[]>([]);
  const [categories, setCategories] = useState<FaqCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  // FAQ Form state
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({ category: "", question: "", answer: "" });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  // Category management state
  const [showCatManager, setShowCatManager] = useState(false);
  const [newCatName, setNewCatName] = useState("");
  const [newCatIcon, setNewCatIcon] = useState("HelpCircle");
  const [newCatColor, setNewCatColor] = useState("blue");
  const [editingCatIdx, setEditingCatIdx] = useState<number | null>(null);
  const [savingCats, setSavingCats] = useState(false);
  const [savedCats, setSavedCats] = useState(false);

  const loadFaqs = () => {
    setLoading(true);
    fetch("/api/faqs")
      .then((r) => r.json())
      .then((data) => { setFaqs(Array.isArray(data) ? data : []); setLoading(false); })
      .catch(() => setLoading(false));
  };

  const loadCategories = () => {
    fetch("/api/faq-categories")
      .then((r) => r.json())
      .then((data) => {
        const cats = Array.isArray(data) ? data : [];
        setCategories(cats);
        if (cats.length > 0 && !form.category) {
          setForm((prev) => ({ ...prev, category: cats[0].name }));
        }
      })
      .catch(() => {});
  };

  useEffect(() => { loadFaqs(); loadCategories(); }, []);

  // ── FAQ CRUD ──────────────────────────────────────────────

  const handleSaveFaq = async () => {
    if (!form.question.trim() || !form.answer.trim()) return;
    setSaving(true);
    setSaved(false);

    if (editingId) {
      await fetch(`/api/faqs/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    } else {
      await fetch("/api/faqs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    }

    setSaving(false);
    setSaved(true);
    setShowForm(false);
    setEditingId(null);
    setForm({ category: categories[0]?.name || "General", question: "", answer: "" });
    loadFaqs();
    setTimeout(() => setSaved(false), 3000);
  };

  const handleEditFaq = (faq: Faq) => {
    setEditingId(faq._id);
    setForm({ category: faq.category, question: faq.question, answer: faq.answer });
    setShowForm(true);
    setShowCatManager(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDeleteFaq = async (id: string) => {
    if (!confirm("Delete this FAQ?")) return;
    await fetch(`/api/faqs/${id}`, { method: "DELETE" });
    setFaqs((prev) => prev.filter((f) => f._id !== id));
  };

  const handleCancelFaq = () => {
    setShowForm(false);
    setEditingId(null);
    setForm({ category: categories[0]?.name || "General", question: "", answer: "" });
  };

  // ── Category Management ───────────────────────────────────

  const handleAddCategory = () => {
    if (!newCatName.trim()) return;
    if (categories.some((c) => c.name.toLowerCase() === newCatName.trim().toLowerCase())) return;
    setCategories([...categories, { name: newCatName.trim(), icon: newCatIcon, color: newCatColor }]);
    setNewCatName("");
    setNewCatIcon("HelpCircle");
    setNewCatColor("blue");
  };

  const handleUpdateCategory = (idx: number) => {
    if (!newCatName.trim()) return;
    const oldName = categories[idx].name;
    const updated = [...categories];
    updated[idx] = { name: newCatName.trim(), icon: newCatIcon, color: newCatColor };
    setCategories(updated);
    setEditingCatIdx(null);
    setNewCatName("");
    setNewCatIcon("HelpCircle");
    setNewCatColor("blue");
    // Also update FAQs with old category name
    if (oldName !== newCatName.trim()) {
      faqs.filter((f) => f.category === oldName).forEach(async (f) => {
        await fetch(`/api/faqs/${f._id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ category: newCatName.trim() }),
        });
      });
      setFaqs((prev) => prev.map((f) => f.category === oldName ? { ...f, category: newCatName.trim() } : f));
    }
  };

  const handleDeleteCategory = (idx: number) => {
    const cat = categories[idx];
    const faqCount = faqs.filter((f) => f.category === cat.name).length;
    if (faqCount > 0) {
      if (!confirm(`This category has ${faqCount} FAQs. Delete category and all its FAQs?`)) return;
      faqs.filter((f) => f.category === cat.name).forEach(async (f) => {
        await fetch(`/api/faqs/${f._id}`, { method: "DELETE" });
      });
      setFaqs((prev) => prev.filter((f) => f.category !== cat.name));
    }
    setCategories(categories.filter((_, i) => i !== idx));
  };

  const handleSaveCategories = async () => {
    setSavingCats(true);
    setSavedCats(false);
    await fetch("/api/faq-categories", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ categories }),
    });
    setSavingCats(false);
    setSavedCats(true);
    setTimeout(() => setSavedCats(false), 3000);
  };

  const startEditCategory = (idx: number) => {
    const cat = categories[idx];
    setEditingCatIdx(idx);
    setNewCatName(cat.name);
    setNewCatIcon(cat.icon);
    setNewCatColor(cat.color);
  };

  const faqCategories = Array.from(new Set(faqs.map((f) => f.category)));
  const filtered = filter === "all" ? faqs : faqs.filter((f) => f.category === filter);

  const inputClass =
    "w-full bg-white border border-gray-200 rounded-lg px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-[#0073aa] focus:ring-1 focus:ring-[#0073aa]/20 transition-colors";

  const colorDot = (color: string) => {
    const map: Record<string, string> = {
      blue: "bg-blue-500", sky: "bg-sky-500", indigo: "bg-indigo-500", emerald: "bg-emerald-500",
      amber: "bg-amber-500", rose: "bg-rose-500", purple: "bg-purple-500", teal: "bg-teal-500",
      orange: "bg-orange-500", gray: "bg-gray-500",
    };
    return map[color] || "bg-gray-500";
  };

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">FAQs</h1>
          <p className="text-sm text-gray-500 mt-1">
            {faqs.length} questions across {faqCategories.length} categories
          </p>
        </div>
        <div className="flex gap-2">
          <button onClick={loadFaqs} className="p-2 rounded-lg border border-gray-200 text-gray-500 hover:text-[#0073aa] hover:border-[#0073aa]/30 transition-colors">
            <RefreshCw className="w-4 h-4" />
          </button>
          <button
            onClick={() => { setShowCatManager(!showCatManager); setShowForm(false); }}
            className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-sm transition-colors border ${
              showCatManager
                ? "bg-gray-100 text-gray-700 border-gray-300"
                : "bg-white text-gray-600 border-gray-200 hover:border-[#0073aa]/30 hover:text-[#0073aa]"
            }`}
          >
            <Settings2 className="w-4 h-4" /> Categories
          </button>
          <button
            onClick={() => { setShowForm(true); setShowCatManager(false); setEditingId(null); setForm({ category: categories[0]?.name || "General", question: "", answer: "" }); }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#0073aa] hover:bg-[#005a87] text-white text-sm font-medium rounded-sm transition-colors"
          >
            <Plus className="w-4 h-4" /> Add FAQ
          </button>
        </div>
      </div>

      {/* Success toasts */}
      {saved && (
        <div className="mb-5 flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 text-sm rounded-lg px-4 py-3">
          <CheckCircle className="w-4 h-4" />
          FAQ {editingId ? "updated" : "added"} successfully.
        </div>
      )}
      {savedCats && (
        <div className="mb-5 flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 text-sm rounded-lg px-4 py-3">
          <CheckCircle className="w-4 h-4" />
          Categories saved successfully. Changes are now live on the website.
        </div>
      )}

      {/* ── Category Manager ─────────────────────────────── */}
      {showCatManager && (
        <div className="bg-white rounded-lg border border-gray-200 p-5 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-gray-900">Manage Categories</h2>
            <button onClick={() => setShowCatManager(false)} className="p-1 text-gray-400 hover:text-gray-600">
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Existing categories */}
          <div className="space-y-2 mb-4">
            {categories.map((cat, idx) => (
              <div key={idx} className="flex items-center gap-3 px-3 py-2.5 rounded-lg border border-gray-100 bg-gray-50/50">
                <div className={`w-3 h-3 rounded-full ${colorDot(cat.color)}`} />
                <span className="text-sm font-medium text-gray-900 flex-1">{cat.name}</span>
                <span className="text-xs text-gray-400">
                  {faqs.filter((f) => f.category === cat.name).length} FAQs
                </span>
                <button onClick={() => startEditCategory(idx)} className="p-1 text-gray-400 hover:text-[#0073aa] transition-colors">
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button onClick={() => handleDeleteCategory(idx)} className="p-1 text-gray-400 hover:text-red-500 transition-colors">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>

          {/* Add / Edit category form */}
          <div className="border-t border-gray-100 pt-4">
            <p className="text-xs font-medium text-gray-600 mb-2">
              {editingCatIdx !== null ? "Edit Category" : "Add New Category"}
            </p>
            <div className="flex gap-2 flex-wrap">
              <input
                value={newCatName}
                onChange={(e) => setNewCatName(e.target.value)}
                placeholder="Category name"
                className={`${inputClass} flex-1 min-w-[200px]`}
              />
              <select value={newCatColor} onChange={(e) => setNewCatColor(e.target.value)}
                className={`${inputClass} w-28`}>
                {COLOR_OPTIONS.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
              {editingCatIdx !== null ? (
                <div className="flex gap-2">
                  <button
                    onClick={() => handleUpdateCategory(editingCatIdx)}
                    disabled={!newCatName.trim()}
                    className="px-4 py-2.5 bg-[#0073aa] hover:bg-[#005a87] text-white text-sm font-medium rounded-sm transition-colors disabled:opacity-60"
                  >
                    Update
                  </button>
                  <button
                    onClick={() => { setEditingCatIdx(null); setNewCatName(""); }}
                    className="px-3 py-2.5 text-sm text-gray-600 hover:text-gray-900"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  onClick={handleAddCategory}
                  disabled={!newCatName.trim()}
                  className="inline-flex items-center gap-1 px-4 py-2.5 bg-[#0073aa] hover:bg-[#005a87] text-white text-sm font-medium rounded-sm transition-colors disabled:opacity-60"
                >
                  <Plus className="w-4 h-4" /> Add
                </button>
              )}
            </div>
          </div>

          {/* Save categories button */}
          <div className="mt-4 pt-4 border-t border-gray-100 flex justify-end">
            <button
              onClick={handleSaveCategories}
              disabled={savingCats}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0073aa] hover:bg-[#005a87] disabled:opacity-60 text-white text-sm font-medium rounded-sm transition-colors"
            >
              {savingCats ? (
                <><Loader2 className="w-4 h-4 animate-spin" /> Saving...</>
              ) : (
                <><Save className="w-4 h-4" /> Save Categories</>
              )}
            </button>
          </div>
        </div>
      )}

      {/* ── Add / Edit FAQ Form ──────────────────────────── */}
      {showForm && (
        <div className="bg-white rounded-lg border border-gray-200 p-5 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-gray-900">
              {editingId ? "Edit FAQ" : "Add New FAQ"}
            </h2>
            <button onClick={handleCancelFaq} className="p-1 text-gray-400 hover:text-gray-600">
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className={`${inputClass} cursor-pointer`}
              >
                {categories.map((c) => (
                  <option key={c.name} value={c.name}>{c.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Question *</label>
              <input
                value={form.question}
                onChange={(e) => setForm({ ...form, question: e.target.value })}
                placeholder="What is the question?"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Answer *</label>
              <textarea
                value={form.answer}
                onChange={(e) => setForm({ ...form, answer: e.target.value })}
                placeholder="Provide a detailed answer..."
                rows={4}
                className={`${inputClass} resize-none`}
              />
            </div>
            <div className="flex gap-2 pt-1">
              <button
                onClick={handleSaveFaq}
                disabled={saving || !form.question.trim() || !form.answer.trim()}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0073aa] hover:bg-[#005a87] disabled:opacity-60 text-white text-sm font-medium rounded-sm transition-colors"
              >
                {saving ? (
                  <><Loader2 className="w-4 h-4 animate-spin" /> Saving...</>
                ) : (
                  <><Save className="w-4 h-4" /> {editingId ? "Update" : "Add FAQ"}</>
                )}
              </button>
              <button onClick={handleCancelFaq} className="px-4 py-2.5 text-sm text-gray-600 hover:text-gray-900 transition-colors">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Filter pills */}
      <div className="flex gap-2 mb-5 flex-wrap">
        <button
          onClick={() => setFilter("all")}
          className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
            filter === "all"
              ? "bg-[#23282d] text-white border-[#23282d]"
              : "bg-white text-gray-600 border-gray-200 hover:border-[#0073aa]/30"
          }`}
        >
          All ({faqs.length})
        </button>
        {faqCategories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
              filter === cat
                ? "bg-[#23282d] text-white border-[#23282d]"
                : "bg-white text-gray-600 border-gray-200 hover:border-[#0073aa]/30"
            }`}
          >
            {cat} ({faqs.filter((f) => f.category === cat).length})
          </button>
        ))}
      </div>

      {/* FAQ list */}
      <div className="space-y-2">
        {loading ? (
          <div className="flex items-center justify-center h-40 bg-white rounded-lg border border-gray-100">
            <div className="w-7 h-7 border-4 border-[#0073aa] border-t-transparent rounded-full animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="bg-white rounded-lg border border-gray-100 p-12 text-center">
            <HelpCircle className="w-10 h-10 text-gray-200 mx-auto mb-3" />
            <p className="text-sm text-gray-400">No FAQs found</p>
          </div>
        ) : (
          filtered.map((faq) => (
            <div key={faq._id} className="bg-white rounded-lg border border-gray-200 p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-gray-100 text-gray-500 uppercase tracking-wider">
                      {faq.category}
                    </span>
                  </div>
                  <h3 className="text-sm font-semibold text-gray-900 mb-1">{faq.question}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">{faq.answer}</p>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    onClick={() => handleEditFaq(faq)}
                    className="p-1.5 rounded-lg text-gray-400 hover:text-[#0073aa] hover:bg-blue-50 transition-colors"
                    title="Edit"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDeleteFaq(faq._id)}
                    className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
