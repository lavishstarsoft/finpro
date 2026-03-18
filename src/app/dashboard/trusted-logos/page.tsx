"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2, Save, CheckCircle, Loader2, RefreshCw, Star, Pencil, X, ShieldCheck, Image as ImageIcon, UploadCloud } from "lucide-react";
import Image from "next/image";

type Logo = {
  name: string;
  text: string;
  style: string;
  imageUrl?: string;
};

// Common tailwind typography combinations to make it easier for admins
const PRESET_STYLES = [
  { label: "Bold & Tight", value: "font-bold tracking-tight text-lg md:text-xl" },
  { label: "Semibold Italic", value: "font-semibold italic text-lg md:text-xl" },
  { label: "Bold Wide Uppercase", value: "font-bold tracking-widest uppercase text-sm md:text-base" },
  { label: "Extra Bold Wide Uppercase", value: "font-extrabold tracking-[0.2em] uppercase text-sm md:text-base" },
  { label: "Light Wide Lowercase", value: "font-light tracking-wider lowercase text-xl md:text-2xl" },
  { label: "Black Italic", value: "font-black italic text-lg md:text-xl" },
  { label: "Extra Light Wide Uppercase", value: "font-extralight tracking-[0.3em] uppercase text-base md:text-lg" },
  { label: "Medium Wide Lowercase", value: "font-medium tracking-wider lowercase text-lg md:text-xl" },
  { label: "Custom", value: "custom" },
];

export default function TrustedLogosPage() {
  const [logos, setLogos] = useState<Logo[]>([]);
  const [loading, setLoading] = useState(true);

  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);

  // Form state
  const [showForm, setShowForm] = useState(false);
  const [editingIdx, setEditingIdx] = useState<number | null>(null);
  const [form, setForm] = useState({ name: "", text: "", stylePreset: PRESET_STYLES[0].value, customStyle: "", imageUrl: "" });

  const loadLogos = () => {
    setLoading(true);
    fetch("/api/trusted-logos")
      .then((r) => r.json())
      .then((data) => {
        setLogos(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => { loadLogos(); }, []);

  const handleSaveToDb = async (updatedLogos: Logo[]) => {
    setSaving(true);
    setSaved(false);
    await fetch("/api/trusted-logos", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ logos: updatedLogos }),
    });
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleFormSubmit = () => {
    if (!form.name.trim() || (!form.text.trim() && !form.imageUrl)) return;

    const finalStyle = form.stylePreset === "custom" ? form.customStyle : form.stylePreset;
    const newLogo: Logo = { name: form.name, text: form.text, style: finalStyle };
    if (form.imageUrl) newLogo.imageUrl = form.imageUrl;

    let updated;
    if (editingIdx !== null) {
      updated = [...logos];
      updated[editingIdx] = newLogo;
    } else {
      updated = [...logos, newLogo];
    }

    setLogos(updated);
    handleSaveToDb(updated);
    handleCancelForm();
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingImage(true);
    const formData = new FormData();
    formData.append("image", file);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (data.url) {
        setForm((prev) => ({ ...prev, imageUrl: data.url }));
      }
    } catch (error) {
      console.error("Upload failed", error);
    } finally {
      setUploadingImage(false);
    }
  };

  const handleDelete = (idx: number) => {
    if (!confirm("Remove this logo?")) return;
    const updated = logos.filter((_, i) => i !== idx);
    setLogos(updated);
    handleSaveToDb(updated);
  };

  const handleEdit = (idx: number) => {
    const l = logos[idx];
    const isPreset = PRESET_STYLES.some(p => p.value === l.style);
    setForm({
      name: l.name,
      text: l.text,
      stylePreset: isPreset ? l.style : "custom",
      customStyle: isPreset ? "" : l.style,
      imageUrl: l.imageUrl || "",
    });
    setEditingIdx(idx);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingIdx(null);
    setForm({ name: "", text: "", stylePreset: PRESET_STYLES[0].value, customStyle: "", imageUrl: "" });
  };

  const inputClass = "w-full bg-white border border-gray-200 rounded-lg px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-[#0073aa] focus:ring-1 focus:ring-[#0073aa]/20 transition-colors";

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Trusted Logos</h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage text/image logos shown in the scrolling marquee ({logos.length} total)
          </p>
        </div>
        <div className="flex gap-2">
          <button onClick={loadLogos} className="p-2 rounded-lg border border-gray-200 text-gray-500 hover:text-[#0073aa] hover:border-[#0073aa]/30 transition-colors">
            <RefreshCw className="w-4 h-4" />
          </button>
          <button
            onClick={() => { setShowForm(true); setEditingIdx(null); setForm({ name: "", text: "", stylePreset: PRESET_STYLES[0].value, customStyle: "", imageUrl: "" }); }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#0073aa] hover:bg-[#005a87] text-white text-sm font-medium rounded-sm transition-colors"
          >
            <Plus className="w-4 h-4" /> Add Logo
          </button>
        </div>
      </div>

      {/* Success toast */}
      {saved && (
        <div className="mb-5 flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 text-sm rounded-lg px-4 py-3">
          <CheckCircle className="w-4 h-4" />
          Logos updated successfully and are live on the website.
        </div>
      )}

      {/* Add / Edit Form */}
      {showForm && (
        <div className="bg-white rounded-lg border border-gray-200 p-5 mb-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-sm font-semibold text-gray-900">
              {editingIdx !== null ? "Edit Logo" : "Add New Logo"}
            </h2>
            <button onClick={handleCancelForm} className="p-1 text-gray-400 hover:text-gray-600">
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Company Name</label>
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value, text: form.text || e.target.value })}
                placeholder="e.g. TechNova"
                className={inputClass}
              />
              <p className="text-[10px] text-gray-400 mt-1">Used for internal reference.</p>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Upload Image (Optional)</label>
              <div className="flex items-center gap-3">
                <label className="cursor-pointer flex items-center justify-center h-10 px-4 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-100 transition-colors">
                  {uploadingImage ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <UploadCloud className="w-4 h-4 mr-2" />}
                  {uploadingImage ? "Uploading..." : "Choose File"}
                  <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} disabled={uploadingImage} />
                </label>
                {form.imageUrl && (
                  <button onClick={() => setForm(p => ({ ...p, imageUrl: "" }))} className="text-xs text-red-500 hover:underline">
                    Remove Image
                  </button>
                )}
              </div>
              <p className="text-[10px] text-gray-400 mt-1">Overrides text display if an image is provided.</p>
            </div>
          </div>

          <div className="mb-5">
            <label className="block text-xs font-medium text-gray-600 mb-1">Fallback Display Text</label>
            <input
              value={form.text}
              onChange={(e) => setForm({ ...form, text: e.target.value })}
              placeholder="e.g. TECH·NOVA"
              className={inputClass}
            />
            <p className="text-[10px] text-gray-400 mt-1">Used if no image is uploaded.</p>
          </div>

          {!form.imageUrl && (
            <div className="mb-5">
              <label className="block text-xs font-medium text-gray-600 mb-1">Typography Style (Text Only)</label>
              <div className="flex gap-2">
                <select
                  value={form.stylePreset}
                  onChange={(e) => setForm({ ...form, stylePreset: e.target.value })}
                  className={`${inputClass} sm:w-1/2`}
                >
                  {PRESET_STYLES.map(p => <option key={p.value} value={p.value}>{p.label}</option>)}
                </select>
                {form.stylePreset === "custom" && (
                  <input
                    value={form.customStyle}
                    onChange={(e) => setForm({ ...form, customStyle: e.target.value })}
                    placeholder="Tailwind classes (e.g. font-bold text-lg)"
                    className={`${inputClass} sm:w-1/2`}
                  />
                )}
              </div>
            </div>
          )}

          <div className="mb-5">
            <label className="block text-xs font-medium text-gray-600 mb-2">Live Preview</label>
            <div className="p-4 bg-gray-50 rounded-lg flex items-center justify-center min-h-[100px] border border-gray-100">
              {form.imageUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={form.imageUrl} alt={form.name} className="max-h-16 w-auto object-contain" />
              ) : (
                <span className={`text-gray-800 ${form.stylePreset === "custom" ? form.customStyle : form.stylePreset}`}>
                  {form.text || "Preview Text"}
                </span>
              )}
            </div>
          </div>

          <div className="flex gap-2 border-t border-gray-100 pt-4">
            <button
              onClick={handleFormSubmit}
              disabled={saving || !form.name.trim() || (!form.text.trim() && !form.imageUrl)}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0073aa] hover:bg-[#005a87] disabled:opacity-60 text-white text-sm font-medium rounded-sm transition-colors"
            >
              {saving ? (
                <><Loader2 className="w-4 h-4 animate-spin" /> Saving...</>
              ) : (
                <><Save className="w-4 h-4" /> Save Logo</>
              )}
            </button>
            <button onClick={handleCancelForm} className="px-4 py-2.5 text-sm text-gray-600 hover:text-gray-900 transition-colors">
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Logos List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {loading ? (
          <div className="col-span-full flex items-center justify-center h-40 bg-white rounded-lg border border-gray-100">
            <div className="w-7 h-7 border-4 border-[#0073aa] border-t-transparent rounded-full animate-spin" />
          </div>
        ) : logos.length === 0 ? (
          <div className="col-span-full bg-white rounded-lg border border-gray-100 p-12 text-center">
            <ShieldCheck className="w-10 h-10 text-gray-200 mx-auto mb-3" />
            <p className="text-sm text-gray-400">No logos found</p>
          </div>
        ) : (
          logos.map((logo, idx) => (
            <div key={idx} className="bg-white rounded-xl border border-gray-200 p-4 flex flex-col hover:border-[#0073aa]/30 transition-colors">
              <div className="flex items-start justify-between gap-3 mb-4">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-bold text-gray-900">{logo.name}</h3>
                  {logo.imageUrl && (
                    <div title="Image Logo">
                      <ImageIcon className="w-3.5 h-3.5 text-blue-500" />
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-1 shrink-0 bg-gray-50 rounded-lg p-0.5">
                  <button onClick={() => handleEdit(idx)} className="p-1.5 rounded-md text-gray-400 hover:text-[#0073aa] hover:bg-blue-50 transition-colors">
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button onClick={() => handleDelete(idx)} className="p-1.5 rounded-md text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
              <div className="flex-1 flex items-center justify-center min-h-[80px] bg-gray-50/50 rounded-lg border border-dashed border-gray-200 p-2 overflow-hidden">
                 {logo.imageUrl ? (
                   // eslint-disable-next-line @next/next/no-img-element
                   <img src={logo.imageUrl} alt={logo.name} className="max-h-12 w-auto object-contain opacity-80 mix-blend-multiply" />
                 ) : (
                   <span className={`text-gray-800 break-words text-center ${logo.style}`}>
                     {logo.text}
                   </span>
                 )}
              </div>
              <div className="mt-3 text-[10px] text-gray-400 font-mono truncate">
                {logo.imageUrl ? "Image Asset" : logo.style}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
