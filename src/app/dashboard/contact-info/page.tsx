"use client";

import { useEffect, useState } from "react";
import {
  MapPin, Phone, Mail, Clock, Plus, Trash2, Save, CheckCircle, Globe, Loader2,
} from "lucide-react";

type ContactInfo = {
  address: { line1: string; line2: string };
  phones: string[];
  emails: string[];
  workingHours: { weekdays: string; weekend: string };
  mapUrl: string;
};

const EMPTY: ContactInfo = {
  address: { line1: "", line2: "" },
  phones: [""],
  emails: [""],
  workingHours: { weekdays: "", weekend: "" },
  mapUrl: "",
};

export default function ContactInfoPage() {
  const [info, setInfo] = useState<ContactInfo>(EMPTY);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch("/api/contact-info")
      .then((r) => r.json())
      .then((data) => {
        setInfo({
          address: data.address || EMPTY.address,
          phones: data.phones?.length ? data.phones : [""],
          emails: data.emails?.length ? data.emails : [""],
          workingHours: data.workingHours || EMPTY.workingHours,
          mapUrl: data.mapUrl || "",
        });
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    setSaved(false);
    const cleaned = {
      ...info,
      phones: info.phones.filter((p) => p.trim()),
      emails: info.emails.filter((e) => e.trim()),
    };
    await fetch("/api/contact-info", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(cleaned),
    });
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const updatePhone = (idx: number, val: string) => {
    const updated = [...info.phones];
    updated[idx] = val;
    setInfo({ ...info, phones: updated });
  };
  const addPhone = () => setInfo({ ...info, phones: [...info.phones, ""] });
  const removePhone = (idx: number) => {
    const updated = info.phones.filter((_, i) => i !== idx);
    setInfo({ ...info, phones: updated.length ? updated : [""] });
  };

  const updateEmail = (idx: number, val: string) => {
    const updated = [...info.emails];
    updated[idx] = val;
    setInfo({ ...info, emails: updated });
  };
  const addEmail = () => setInfo({ ...info, emails: [...info.emails, ""] });
  const removeEmail = (idx: number) => {
    const updated = info.emails.filter((_, i) => i !== idx);
    setInfo({ ...info, emails: updated.length ? updated : [""] });
  };

  const inputClass =
    "w-full bg-white border border-gray-200 rounded-lg px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-[#0073aa] focus:ring-1 focus:ring-[#0073aa]/20 transition-colors";

  if (loading) {
    return (
      <div className="flex items-center justify-center h-60">
        <div className="w-7 h-7 border-4 border-[#0073aa] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-3xl">
      {/* Save bar */}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Contact Information</h1>
          <p className="text-sm text-gray-500 mt-1">
            Update your business contact details displayed on the website.
          </p>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0073aa] hover:bg-[#005a87] disabled:opacity-60 text-white text-sm font-medium rounded-sm transition-colors"
        >
          {saving ? (
            <><Loader2 className="w-4 h-4 animate-spin" /> Saving...</>
          ) : saved ? (
            <><CheckCircle className="w-4 h-4" /> Saved!</>
          ) : (
            <><Save className="w-4 h-4" /> Save Changes</>
          )}
        </button>
      </div>

      {saved && (
        <div className="mb-5 flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 text-sm rounded-lg px-4 py-3">
          <CheckCircle className="w-4 h-4" />
          Contact information updated successfully. Changes are now live on the website.
        </div>
      )}

      <div className="space-y-5">
        {/* ── Address ──────────────────────────────────────── */}
        <div className="bg-white rounded-lg border border-gray-200 p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
              <MapPin className="w-4 h-4 text-blue-600" />
            </div>
            <h2 className="text-sm font-semibold text-gray-900">Office Address</h2>
          </div>
          <div className="grid gap-3">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Company / Line 1</label>
              <input
                value={info.address.line1}
                onChange={(e) => setInfo({ ...info, address: { ...info.address, line1: e.target.value } })}
                placeholder="Finpro Consulting & Outsourcing"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">City / Line 2</label>
              <input
                value={info.address.line2}
                onChange={(e) => setInfo({ ...info, address: { ...info.address, line2: e.target.value } })}
                placeholder="Hyderabad, Telangana, India"
                className={inputClass}
              />
            </div>
          </div>
        </div>

        {/* ── Phone Numbers ─────────────────────────────────── */}
        <div className="bg-white rounded-lg border border-gray-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center">
                <Phone className="w-4 h-4 text-emerald-600" />
              </div>
              <h2 className="text-sm font-semibold text-gray-900">Phone / WhatsApp</h2>
            </div>
            <button onClick={addPhone} className="inline-flex items-center gap-1 text-xs text-[#0073aa] font-semibold hover:underline">
              <Plus className="w-3.5 h-3.5" /> Add
            </button>
          </div>
          <div className="space-y-2">
            {info.phones.map((phone, idx) => (
              <div key={idx} className="flex gap-2">
                <input
                  value={phone}
                  onChange={(e) => updatePhone(idx, e.target.value)}
                  placeholder="+91 98765 43210"
                  className={`${inputClass} flex-1`}
                />
                {info.phones.length > 1 && (
                  <button onClick={() => removePhone(idx)} className="p-2 text-gray-400 hover:text-red-500 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* ── Email Addresses ──────────────────────────────── */}
        <div className="bg-white rounded-lg border border-gray-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center">
                <Mail className="w-4 h-4 text-indigo-600" />
              </div>
              <h2 className="text-sm font-semibold text-gray-900">Email Addresses</h2>
            </div>
            <button onClick={addEmail} className="inline-flex items-center gap-1 text-xs text-[#0073aa] font-semibold hover:underline">
              <Plus className="w-3.5 h-3.5" /> Add
            </button>
          </div>
          <div className="space-y-2">
            {info.emails.map((email, idx) => (
              <div key={idx} className="flex gap-2">
                <input
                  value={email}
                  onChange={(e) => updateEmail(idx, e.target.value)}
                  placeholder="info@finproconsulting.in"
                  type="email"
                  className={`${inputClass} flex-1`}
                />
                {info.emails.length > 1 && (
                  <button onClick={() => removeEmail(idx)} className="p-2 text-gray-400 hover:text-red-500 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* ── Working Hours ──────────────────────────────── */}
        <div className="bg-white rounded-lg border border-gray-200 p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center">
              <Clock className="w-4 h-4 text-amber-600" />
            </div>
            <h2 className="text-sm font-semibold text-gray-900">Working Hours</h2>
          </div>
          <div className="grid gap-3">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Weekdays</label>
              <input
                value={info.workingHours.weekdays}
                onChange={(e) => setInfo({ ...info, workingHours: { ...info.workingHours, weekdays: e.target.value } })}
                placeholder="Mon – Sat: 9:00 AM – 7:00 PM"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Weekend</label>
              <input
                value={info.workingHours.weekend}
                onChange={(e) => setInfo({ ...info, workingHours: { ...info.workingHours, weekend: e.target.value } })}
                placeholder="Sunday: Closed"
                className={inputClass}
              />
            </div>
          </div>
        </div>

        {/* ── Google Maps URL ────────────────────────────── */}
        <div className="bg-white rounded-lg border border-gray-200 p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-purple-50 flex items-center justify-center">
              <Globe className="w-4 h-4 text-purple-600" />
            </div>
            <h2 className="text-sm font-semibold text-gray-900">Google Maps Link</h2>
          </div>
          <input
            value={info.mapUrl}
            onChange={(e) => setInfo({ ...info, mapUrl: e.target.value })}
            placeholder="https://maps.google.com/..."
            type="url"
            className={inputClass}
          />
        </div>
      </div>
    </div>
  );
}
