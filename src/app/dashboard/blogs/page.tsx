"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus, Pencil, Trash2, AlertCircle, CheckCircle, RefreshCw, Search, Calendar, User as UserIcon, Tag } from "lucide-react";

type Blog = {
  _id: string; title: string; category: string; author: string;
  date: string; status?: string; createdAt: string; excerpt?: string;
};

function statusBadge(status = "draft") {
  if (status === "published") return <span className="inline-block text-[11px] font-medium px-2 py-0.5 rounded-sm bg-green-100 text-green-800">Published</span>;
  return <span className="inline-block text-[11px] font-medium px-2 py-0.5 rounded-sm bg-amber-100 text-amber-800">Draft</span>;
}

export default function BlogsPage() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState<string | null>(null);
  const [filter, setFilter] = useState("all");

  const load = () => {
    setLoading(true);
    fetch("/api/blogs").then(r => r.json()).then(data => { setBlogs(Array.isArray(data) ? data : []); setLoading(false); }).catch(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this post? This cannot be undone.")) return;
    setDeleting(id);
    await fetch(`/api/blogs/${id}`, { method: "DELETE" });
    setDeleting(null);
    load();
  };

  const filteredBlogs = filter === "all" ? blogs : blogs.filter(b => b.status === filter);
  const publishedCount = blogs.filter(b => b.status === "published").length;
  const draftCount = blogs.filter(b => b.status === "draft").length;

  return (
    <div>
      {/* Top section with filters */}
      <div className="mb-4">
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <button
            onClick={() => setFilter("all")}
            className={`px-0 py-1 font-medium transition-colors ${filter === "all" ? "text-gray-900 border-b-2 border-[#0073aa]" : "text-[#0073aa] hover:text-gray-900"}`}
          >
            All ({blogs.length})
          </button>
          <span className="text-gray-400">|</span>
          <button
            onClick={() => setFilter("published")}
            className={`px-0 py-1 font-medium transition-colors ${filter === "published" ? "text-gray-900 border-b-2 border-[#0073aa]" : "text-[#0073aa] hover:text-gray-900"}`}
          >
            Published ({publishedCount})
          </button>
          <span className="text-gray-400">|</span>
          <button
            onClick={() => setFilter("draft")}
            className={`px-0 py-1 font-medium transition-colors ${filter === "draft" ? "text-gray-900 border-b-2 border-[#0073aa]" : "text-[#0073aa] hover:text-gray-900"}`}
          >
            Draft ({draftCount})
          </button>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <div className="relative flex-1 max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search posts..."
              className="w-full pl-9 pr-3 py-1.5 text-sm border border-gray-300 rounded-sm focus:outline-none focus:ring-1 focus:ring-[#0073aa] focus:border-[#0073aa]"
            />
          </div>
          <select className="text-sm border border-gray-300 rounded-sm px-2 py-1.5 bg-white focus:outline-none focus:ring-1 focus:ring-[#0073aa]">
            <option>All categories</option>
            <option>GST & Indirect Tax</option>
            <option>Income Tax</option>
            <option>Business Registration</option>
            <option>Virtual CFO</option>
            <option>Compliance</option>
          </select>
          <button
            onClick={load}
            className="px-3 py-1.5 text-sm border border-gray-300 rounded-sm hover:bg-gray-50 transition-colors"
            disabled={loading}
          >
            {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : "Filter"}
          </button>
        </div>
        <Link
          href="/dashboard/blogs/new"
          className="inline-flex items-center gap-2 bg-[#0073aa] hover:bg-[#005a87] text-white px-4 py-1.5 text-sm font-medium rounded-sm transition-colors"
        >
          <Plus className="w-4 h-4" /> Add New
        </Link>
      </div>

      {/* WordPress-style table */}
      <div className="bg-white border border-gray-200 shadow-sm">
        {loading ? (
          <div className="flex items-center justify-center h-40">
            <div className="w-6 h-6 border-2 border-[#0073aa] border-t-transparent rounded-full animate-spin" />
          </div>
        ) : filteredBlogs.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-gray-500 mb-3">No posts found.</p>
            <Link href="/dashboard/blogs/new" className="text-[#0073aa] hover:underline">Add your first post</Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-3 py-2.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    <input type="checkbox" className="rounded border-gray-300" />
                  </th>
                  <th className="text-left px-3 py-2.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">Title</th>
                  <th className="text-left px-3 py-2.5 text-xs font-semibold text-gray-600 uppercase tracking-wider hidden md:table-cell">Author</th>
                  <th className="text-left px-3 py-2.5 text-xs font-semibold text-gray-600 uppercase tracking-wider hidden lg:table-cell">Categories</th>
                  <th className="text-left px-3 py-2.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">Status</th>
                  <th className="text-left px-3 py-2.5 text-xs font-semibold text-gray-600 uppercase tracking-wider hidden sm:table-cell">Date</th>
                </tr>
              </thead>
              <tbody>
                {filteredBlogs.map((blog, index) => (
                  <tr
                    key={blog._id}
                    className={`border-b border-gray-100 ${index % 2 === 1 ? "bg-gray-50/30" : "bg-white"} hover:bg-blue-50/40 transition-colors group`}
                  >
                    <td className="px-3 py-3">
                      <input type="checkbox" className="rounded border-gray-300" />
                    </td>
                    <td className="px-3 py-3">
                      <div>
                        <Link
                          href={`/dashboard/blogs/edit/${blog._id}`}
                          className="text-sm font-medium text-[#0073aa] hover:underline leading-snug"
                        >
                          {blog.title}
                        </Link>
                        <div className="flex items-center gap-2 mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Link href={`/dashboard/blogs/edit/${blog._id}`} className="text-xs text-[#0073aa] hover:underline">Edit</Link>
                          <span className="text-gray-300">|</span>
                          <button onClick={() => handleDelete(blog._id)} className="text-xs text-red-600 hover:underline">
                            {deleting === blog._id ? "Deleting..." : "Delete"}
                          </button>
                          <span className="text-gray-300">|</span>
                          <Link href={`/blog/${blog._id}`} target="_blank" className="text-xs text-[#0073aa] hover:underline">View</Link>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-3 hidden md:table-cell">
                      <div className="flex items-center gap-1.5">
                        <UserIcon className="w-3.5 h-3.5 text-gray-400" />
                        <span className="text-sm text-gray-600">{blog.author}</span>
                      </div>
                    </td>
                    <td className="px-3 py-3 hidden lg:table-cell">
                      <div className="flex items-center gap-1.5">
                        <Tag className="w-3.5 h-3.5 text-gray-400" />
                        <span className="text-sm text-gray-600">{blog.category}</span>
                      </div>
                    </td>
                    <td className="px-3 py-3">
                      {statusBadge(blog.status)}
                    </td>
                    <td className="px-3 py-3 hidden sm:table-cell">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-gray-400" />
                        <span className="text-sm text-gray-600">
                          {new Date(blog.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Bulk actions */}
      {filteredBlogs.length > 0 && (
        <div className="mt-4 flex items-center justify-between text-sm">
          <div className="flex items-center gap-3">
            <select className="text-sm border border-gray-300 rounded-sm px-2 py-1 bg-white">
              <option>Bulk actions</option>
              <option>Edit</option>
              <option>Move to Trash</option>
            </select>
            <button className="px-3 py-1 border border-gray-300 rounded-sm hover:bg-gray-50 transition-colors">
              Apply
            </button>
          </div>
          <div className="text-gray-500">
            {filteredBlogs.length} item{filteredBlogs.length !== 1 ? "s" : ""}
          </div>
        </div>
      )}
    </div>
  );
}