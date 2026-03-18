"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2, RefreshCw, User as UserIcon, Mail, Calendar, Shield } from "lucide-react";

type AdminUser = {
  _id: string;
  username: string;
  email?: string;
  role: string;
  createdAt: string;
  lastLogin?: string;
};

export default function AdminUsersPage() {
  const [admins, setAdmins] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ username: "", password: "", email: "" });

  const loadAdmins = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/auth/admins");
      const data = await res.json();
      setAdmins(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Failed to load admins:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const res = await fetch("/api/auth/admins", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setForm({ username: "", password: "", email: "" });
        setShowAddForm(false);
        loadAdmins();
      } else {
        const error = await res.json();
        alert(error.error || "Failed to create admin user");
      }
    } catch (error) {
      console.error("Error creating admin:", error);
      alert("Failed to create admin user");
    } finally {
      setSaving(false);
    }
  };

  useEffect(() => {
    loadAdmins();
  }, []);

  return (
    <div>
      {/* Top toolbar */}
      <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
        <div className="text-sm text-gray-600">
          Manage administrator accounts for the dashboard
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={loadAdmins}
            disabled={loading}
            className="px-3 py-1.5 text-sm border border-gray-300 rounded-sm hover:bg-gray-50 transition-colors"
          >
            {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : "Refresh"}
          </button>
          <button
            onClick={() => setShowAddForm(true)}
            className="inline-flex items-center gap-2 bg-[#0073aa] hover:bg-[#005a87] text-white px-4 py-1.5 text-sm font-medium rounded-sm transition-colors"
          >
            <Plus className="w-4 h-4" /> Add New Admin
          </button>
        </div>
      </div>

      {/* Add admin form */}
      {showAddForm && (
        <div className="bg-white border border-gray-200 shadow-sm p-6 mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Add New Administrator</h3>
          <form onSubmit={handleAddAdmin} className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Username *</label>
              <input
                type="text"
                required
                value={form.username}
                onChange={(e) => setForm({ ...form, username: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-sm focus:outline-none focus:ring-1 focus:ring-[#0073aa] focus:border-[#0073aa]"
                placeholder="admin username"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password *</label>
              <input
                type="password"
                required
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-sm focus:outline-none focus:ring-1 focus:ring-[#0073aa] focus:border-[#0073aa]"
                placeholder="Strong password"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-sm focus:outline-none focus:ring-1 focus:ring-[#0073aa] focus:border-[#0073aa]"
                placeholder="admin@finpro.com"
              />
            </div>
            <div className="md:col-span-3 flex items-center gap-3">
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 bg-[#0073aa] hover:bg-[#005a87] text-white px-4 py-2 text-sm font-medium rounded-sm transition-colors disabled:opacity-50"
              >
                {saving ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
                {saving ? "Creating..." : "Create Admin"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowAddForm(false);
                  setForm({ username: "", password: "", email: "" });
                }}
                className="px-4 py-2 text-sm border border-gray-300 rounded-sm hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Admin users table */}
      <div className="bg-white border border-gray-200 shadow-sm">
        {loading ? (
          <div className="flex items-center justify-center h-40">
            <div className="w-6 h-6 border-2 border-[#0073aa] border-t-transparent rounded-full animate-spin" />
          </div>
        ) : admins.length === 0 ? (
          <div className="p-12 text-center">
            <Shield className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 mb-3">No admin users found.</p>
            <button
              onClick={() => setShowAddForm(true)}
              className="text-[#0073aa] hover:underline"
            >
              Create the first administrator
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-600 uppercase tracking-wider">User</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-600 uppercase tracking-wider">Email</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-600 uppercase tracking-wider">Role</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-600 uppercase tracking-wider">Created</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-600 uppercase tracking-wider">Last Login</th>
                  <th className="text-right px-4 py-3 text-xs font-semibold text-gray-600 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody>
                {admins.map((admin, index) => (
                  <tr
                    key={admin._id}
                    className={`border-b border-gray-100 ${index % 2 === 1 ? "bg-gray-50/30" : "bg-white"} hover:bg-blue-50/40 transition-colors`}
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-[#0073aa] flex items-center justify-center text-white text-sm font-bold shrink-0">
                          {admin.username.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-900">{admin.username}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1.5">
                        {admin.email ? (
                          <>
                            <Mail className="w-3.5 h-3.5 text-gray-400" />
                            <span className="text-sm text-gray-600">{admin.email}</span>
                          </>
                        ) : (
                          <span className="text-sm text-gray-400">Not provided</span>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-block text-[11px] font-medium px-2 py-0.5 rounded-sm bg-blue-100 text-blue-800 capitalize">
                        {admin.role}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-gray-400" />
                        <span className="text-sm text-gray-600">
                          {new Date(admin.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-sm text-gray-600">
                        {admin.lastLogin
                          ? new Date(admin.lastLogin).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })
                          : "Never"
                        }
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <button className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Info section */}
      <div className="mt-6 bg-blue-50 border border-blue-200 p-4 rounded-sm">
        <div className="flex items-start gap-3">
          <Shield className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
          <div>
            <h4 className="text-sm font-semibold text-blue-900 mb-1">Security Information</h4>
            <p className="text-sm text-blue-700 leading-relaxed">
              Admin users have full access to the dashboard, including managing posts, viewing enquiries, and user management.
              Passwords are securely hashed using bcrypt. Always use strong passwords and limit admin access to trusted users only.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}