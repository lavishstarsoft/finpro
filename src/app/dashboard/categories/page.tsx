"use client";

import { useState, useEffect } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  Loader2,
  Tag,
  X,
  GripVertical,
  Check,
  AlertCircle,
  FileText,
} from "lucide-react";
import { toast, Toaster } from "sonner";

interface Category {
  _id: string;
  name: string;
  slug: string;
  color: string;
  description: string;
  order: number;
  createdAt: string;
}

const COLORS = [
  { name: "blue", bg: "bg-blue-100", text: "text-blue-700", dot: "bg-blue-500" },
  { name: "sky", bg: "bg-sky-100", text: "text-sky-700", dot: "bg-sky-500" },
  { name: "indigo", bg: "bg-indigo-100", text: "text-indigo-700", dot: "bg-indigo-500" },
  { name: "purple", bg: "bg-purple-100", text: "text-purple-700", dot: "bg-purple-500" },
  { name: "emerald", bg: "bg-emerald-100", text: "text-emerald-700", dot: "bg-emerald-500" },
  { name: "rose", bg: "bg-rose-100", text: "text-rose-700", dot: "bg-rose-500" },
  { name: "amber", bg: "bg-amber-100", text: "text-amber-700", dot: "bg-amber-500" },
  { name: "gray", bg: "bg-gray-100", text: "text-gray-700", dot: "bg-gray-500" },
];

function getColorClasses(colorName: string) {
  return COLORS.find((c) => c.name === colorName) || COLORS[0];
}

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState<string | null>(null);

  // Form state
  const [formName, setFormName] = useState("");
  const [formColor, setFormColor] = useState("blue");
  const [formDescription, setFormDescription] = useState("");

  // Fetch categories
  const fetchCategories = async () => {
    try {
      const response = await fetch("/api/categories");
      if (!response.ok) throw new Error("Failed to fetch");
      const data = await response.json();
      setCategories(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load categories");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // Open modal for new/edit
  const openModal = (category?: Category) => {
    if (category) {
      setEditingCategory(category);
      setFormName(category.name);
      setFormColor(category.color);
      setFormDescription(category.description || "");
    } else {
      setEditingCategory(null);
      setFormName("");
      setFormColor("blue");
      setFormDescription("");
    }
    setShowModal(true);
  };

  // Close modal
  const closeModal = () => {
    setShowModal(false);
    setEditingCategory(null);
    setFormName("");
    setFormColor("blue");
    setFormDescription("");
  };

  // Save category
  const handleSave = async () => {
    if (!formName.trim()) {
      toast.error("Category name is required");
      return;
    }

    setSaving(true);

    try {
      if (editingCategory) {
        // Update
        const response = await fetch("/api/categories", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            id: editingCategory._id,
            name: formName,
            color: formColor,
            description: formDescription,
          }),
        });

        if (!response.ok) {
          const error = await response.json();
          throw new Error(error.error || "Failed to update");
        }

        toast.success("Category updated successfully");
      } else {
        // Create
        const response = await fetch("/api/categories", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: formName,
            color: formColor,
            description: formDescription,
          }),
        });

        if (!response.ok) {
          const error = await response.json();
          throw new Error(error.error || "Failed to create");
        }

        toast.success("Category created successfully");
      }

      closeModal();
      fetchCategories();
    } catch (error: any) {
      toast.error(error.message || "Something went wrong");
    } finally {
      setSaving(false);
    }
  };

  // Delete category
  const handleDelete = async (category: Category) => {
    if (!confirm(`Are you sure you want to delete "${category.name}"?`)) {
      return;
    }

    setDeleting(category._id);

    try {
      const response = await fetch(`/api/categories?id=${category._id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to delete");
      }

      toast.success("Category deleted successfully");
      fetchCategories();
    } catch (error: any) {
      toast.error(error.message || "Failed to delete category");
    } finally {
      setDeleting(null);
    }
  };

  return (
    <>
      <Toaster richColors position="top-right" />

      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-semibold text-gray-900">Blog Categories</h1>
            <p className="text-sm text-gray-500 mt-1">
              Manage categories for your blog posts
            </p>
          </div>
          <button
            onClick={() => openModal()}
            className="inline-flex items-center gap-2 bg-[#0073aa] hover:bg-[#005a87] text-white px-4 py-2 rounded-sm text-sm font-medium transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add Category
          </button>
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-6 h-6 animate-spin text-[#0073aa]" />
          </div>
        )}

        {/* Empty State */}
        {!loading && categories.length === 0 && (
          <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
            <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
              <Tag className="w-6 h-6 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No categories yet</h3>
            <p className="text-sm text-gray-500 mb-4">
              Create your first category to organize blog posts
            </p>
            <button
              onClick={() => openModal()}
              className="inline-flex items-center gap-2 bg-[#0073aa] hover:bg-[#005a87] text-white px-4 py-2 rounded-sm text-sm font-medium transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add Category
            </button>
          </div>
        )}

        {/* Categories Table */}
        {!loading && categories.length > 0 && (
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider w-10">
                    #
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Category
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Slug
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Color
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Description
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider w-24">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {categories.map((category, index) => {
                  const colorClasses = getColorClasses(category.color);
                  return (
                    <tr key={category._id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3 text-sm text-gray-400">
                        {index + 1}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <span
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${colorClasses.bg} ${colorClasses.text}`}
                          >
                            <span className={`w-1.5 h-1.5 rounded-full ${colorClasses.dot}`} />
                            {category.name}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <code className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                          {category.slug}
                        </code>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-sm text-gray-600 capitalize">{category.color}</span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-sm text-gray-500 line-clamp-1">
                          {category.description || "-"}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => openModal(category)}
                            className="p-1.5 text-gray-400 hover:text-[#0073aa] hover:bg-blue-50 rounded transition-colors"
                            title="Edit"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(category)}
                            disabled={deleting === category._id}
                            className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors disabled:opacity-50"
                            title="Delete"
                          >
                            {deleting === category._id ? (
                              <Loader2 className="w-4 h-4 animate-spin" />
                            ) : (
                              <Trash2 className="w-4 h-4" />
                            )}
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Info Box */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex gap-3">
          <AlertCircle className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
          <div className="text-sm text-blue-800">
            <p className="font-medium mb-1">Managing Categories</p>
            <ul className="list-disc list-inside text-blue-700 space-y-0.5">
              <li>Categories help organize your blog posts</li>
              <li>You cannot delete a category that has posts assigned to it</li>
              <li>Colors help visually distinguish categories in the blog</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg w-full max-w-md shadow-xl">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b">
              <h3 className="text-lg font-semibold text-gray-900">
                {editingCategory ? "Edit Category" : "Add Category"}
              </h3>
              <button
                onClick={closeModal}
                className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-5 space-y-4">
              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Category Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="e.g. GST & Indirect Tax"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0073aa]/20 focus:border-[#0073aa]"
                />
              </div>

              {/* Color */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Color
                </label>
                <div className="flex flex-wrap gap-2">
                  {COLORS.map((color) => (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => setFormColor(color.name)}
                      className={`w-8 h-8 rounded-full ${color.dot} flex items-center justify-center transition-transform hover:scale-110 ${
                        formColor === color.name
                          ? "ring-2 ring-offset-2 ring-gray-400"
                          : ""
                      }`}
                    >
                      {formColor === color.name && (
                        <Check className="w-4 h-4 text-white" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Preview */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Preview
                </label>
                <div className="p-3 bg-gray-50 rounded-md">
                  {formName ? (
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${
                        getColorClasses(formColor).bg
                      } ${getColorClasses(formColor).text}`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          getColorClasses(formColor).dot
                        }`}
                      />
                      {formName}
                    </span>
                  ) : (
                    <span className="text-sm text-gray-400">
                      Enter a name to see preview
                    </span>
                  )}
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Description (optional)
                </label>
                <textarea
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  placeholder="Brief description of this category..."
                  rows={2}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[#0073aa]/20 focus:border-[#0073aa]"
                />
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-end gap-2 px-5 py-4 border-t bg-gray-50">
              <button
                onClick={closeModal}
                className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-800 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={saving || !formName.trim()}
                className="inline-flex items-center gap-2 bg-[#0073aa] hover:bg-[#005a87] text-white px-4 py-2 rounded-sm text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {saving && <Loader2 className="w-4 h-4 animate-spin" />}
                {editingCategory ? "Update" : "Create"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
