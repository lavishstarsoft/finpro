"use client";

import { useEffect, useState } from "react";
import { MessageSquare, Phone, FileText, AlertCircle, Clock, CheckCircle, TrendingUp } from "lucide-react";

type Stats = {
  consultations: number;
  contacts: number;
  blogs: number;
  newConsultations: number;
  newContacts: number;
  recentConsultations: Array<{ _id: string; name: string; phone: string; service: string; createdAt: string; status: string }>;
  recentContacts: Array<{ _id: string; name: string; email: string; subject?: string; createdAt: string; status: string }>;
};

function StatCard({ label, value, sub, icon: Icon, color }: {
  label: string; value: number; sub?: string; icon: React.ElementType; color: string;
}) {
  return (
    <div className="bg-white border border-gray-200 p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-sm flex items-center justify-center ${color}`}>
              <Icon className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-2xl font-semibold text-gray-900 leading-none">{value}</p>
              <p className="text-sm text-gray-600 mt-1">{label}</p>
            </div>
          </div>
          {sub && (
            <p className="text-xs text-[#0073aa] font-medium mt-2 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              {sub}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function QuickStats({ stats }: { stats: Stats | null }) {
  return (
    <div className="bg-white border border-gray-200 shadow-sm">
      <div className="px-4 py-3 border-b border-gray-200">
        <h3 className="text-sm font-semibold text-gray-900">At a Glance</h3>
      </div>
      <div className="p-4 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-700">Total Posts</span>
          <span className="text-sm font-semibold text-gray-900">{stats?.blogs ?? 0}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-700">Total Consultations</span>
          <span className="text-sm font-semibold text-gray-900">{stats?.consultations ?? 0}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-700">Total Enquiries</span>
          <span className="text-sm font-semibold text-gray-900">{stats?.contacts ?? 0}</span>
        </div>
        <div className="border-t border-gray-100 pt-3 mt-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-700">New Consultations</span>
            <span className="text-sm font-semibold text-[#0073aa]">{stats?.newConsultations ?? 0}</span>
          </div>
          <div className="flex items-center justify-between mt-1">
            <span className="text-sm text-gray-700">New Enquiries</span>
            <span className="text-sm font-semibold text-[#0073aa]">{stats?.newContacts ?? 0}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function statusBadge(status: string) {
  if (status === "new") return <span className="inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-sm bg-blue-100 text-blue-800">New</span>;
  if (status === "contacted") return <span className="inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-sm bg-amber-100 text-amber-800">In Progress</span>;
  return <span className="inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-sm bg-green-100 text-green-800">Done</span>;
}

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/stats")
      .then((r) => r.json())
      .then((data) => { setStats(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="w-6 h-6 border-2 border-[#0073aa] border-t-transparent rounded-full animate-spin" />
    </div>
  );

  return (
    <div>
      {/* Welcome section */}
      <div className="mb-6">
        <div className="bg-white border border-gray-200 shadow-sm p-4">
          <h2 className="text-lg font-semibold text-gray-900 mb-2">Welcome to Finpro Admin</h2>
          <p className="text-sm text-gray-600">Manage your consulting business from this dashboard. View stats, manage posts, and handle client enquiries.</p>
        </div>
      </div>

      {/* Dashboard widgets grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Left column - main stats */}
        <div className="lg:col-span-2 space-y-6">

          {/* Stat cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <StatCard
              label="Consultations"
              value={stats?.consultations ?? 0}
              sub={stats?.newConsultations ? `${stats.newConsultations} new` : undefined}
              icon={MessageSquare}
              color="bg-[#0073aa]"
            />
            <StatCard
              label="Enquiries"
              value={stats?.contacts ?? 0}
              sub={stats?.newContacts ? `${stats.newContacts} new` : undefined}
              icon={Phone}
              color="bg-[#00a0d2]"
            />
            <StatCard
              label="Posts"
              value={stats?.blogs ?? 0}
              icon={FileText}
              color="bg-[#135e96]"
            />
          </div>

          {/* Recent activity */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

            {/* Recent Consultations */}
            <div className="bg-white border border-gray-200 shadow-sm">
              <div className="px-4 py-3 border-b border-gray-200 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-gray-900">Recent Consultations</h3>
                <a href="/dashboard/consultations" className="text-xs text-[#0073aa] font-medium hover:underline">View All</a>
              </div>
              {!stats?.recentConsultations?.length ? (
                <div className="p-6 text-center text-sm text-gray-500">No consultations yet</div>
              ) : (
                <div className="divide-y divide-gray-100">
                  {stats.recentConsultations.map((c) => (
                    <div key={c._id} className="px-4 py-3 hover:bg-gray-50 transition-colors">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium text-gray-900 truncate">{c.name}</p>
                          <p className="text-xs text-gray-600 mt-0.5">{c.service}</p>
                          <p className="text-xs text-gray-500 mt-0.5">{c.phone}</p>
                        </div>
                        <div className="shrink-0">{statusBadge(c.status)}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Recent Contacts */}
            <div className="bg-white border border-gray-200 shadow-sm">
              <div className="px-4 py-3 border-b border-gray-200 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-gray-900">Recent Enquiries</h3>
                <a href="/dashboard/contacts" className="text-xs text-[#0073aa] font-medium hover:underline">View All</a>
              </div>
              {!stats?.recentContacts?.length ? (
                <div className="p-6 text-center text-sm text-gray-500">No enquiries yet</div>
              ) : (
                <div className="divide-y divide-gray-100">
                  {stats.recentContacts.map((c) => (
                    <div key={c._id} className="px-4 py-3 hover:bg-gray-50 transition-colors">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium text-gray-900 truncate">{c.name}</p>
                          <p className="text-xs text-gray-600 mt-0.5 truncate">{c.email}</p>
                          {c.subject && <p className="text-xs text-gray-500 mt-0.5 truncate">{c.subject}</p>}
                        </div>
                        <div className="shrink-0">{statusBadge(c.status)}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right sidebar */}
        <div className="space-y-6">
          <QuickStats stats={stats} />

          {/* Quick Actions */}
          <div className="bg-white border border-gray-200 shadow-sm">
            <div className="px-4 py-3 border-b border-gray-200">
              <h3 className="text-sm font-semibold text-gray-900">Quick Actions</h3>
            </div>
            <div className="p-4 space-y-2">
              <a href="/dashboard/blogs/new" className="block text-sm text-[#0073aa] hover:underline">Add New Post</a>
              <a href="/dashboard/consultations" className="block text-sm text-[#0073aa] hover:underline">View Consultations</a>
              <a href="/dashboard/contacts" className="block text-sm text-[#0073aa] hover:underline">View Enquiries</a>
              <div className="border-t border-gray-100 pt-2 mt-3">
                <a href="/" target="_blank" className="block text-sm text-[#0073aa] hover:underline">Visit Site</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}