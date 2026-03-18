"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import dynamic from "next/dynamic";
import { ArrowLeft, Save, Loader2, Upload, Image as ImageIcon, X } from "lucide-react";
import { toast, Toaster } from "sonner";
import Cropper from "react-easy-crop";

import SeoSidebar from "@/components/editor/SeoSidebar";
import getCroppedImg from "@/lib/cropImage";

const RichTextEditor = dynamic(() => import("@/components/editor/RichTextEditor"), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-[400px] bg-gray-50 rounded-xl border border-gray-200">
      <Loader2 className="w-6 h-6 animate-spin text-brand-blue" />
    </div>
  ),
});

interface Category {
  _id: string;
  name: string;
  color: string;
}

export default function EditBlogPage() {
  const router = useRouter();
  const params = useParams();
  const blogId = params.id as string;

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState<"settings" | "seo">("settings");
  const [domLoaded, setDomLoaded] = useState(false);

  // Categories
  const [categories, setCategories] = useState<Category[]>([]);
  const [loadingCategories, setLoadingCategories] = useState(true);

  // Form State
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [content, setContent] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [featuredImage, setFeaturedImage] = useState("");
  const [status, setStatus] = useState("draft");
  const [category, setCategory] = useState("");

  // SEO State
  const [metaTitle, setMetaTitle] = useState("");
  const [metaDescription, setMetaDescription] = useState("");
  const [keywords, setKeywords] = useState("");

  // Cropping State
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<any>(null);
  const [isCropping, setIsCropping] = useState(false);
  const [tempImageSrc, setTempImageSrc] = useState("");
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    setDomLoaded(true);
  }, []);

  // Fetch categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch("/api/categories");
        if (!response.ok) throw new Error("Failed to fetch");
        const data = await response.json();
        setCategories(data);
      } catch (error) {
        console.error("Error fetching categories:", error);
      } finally {
        setLoadingCategories(false);
      }
    };
    fetchCategories();
  }, []);

  // Fetch existing blog data
  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const response = await fetch(`/api/blogs/${blogId}`);
        if (!response.ok) throw new Error("Failed to fetch blog");

        const data = await response.json();

        setTitle(data.title || "");
        setSlug(data.slug || "");
        setContent(data.content?.html || (typeof data.content === "string" ? data.content : ""));
        setExcerpt(data.excerpt || "");
        setFeaturedImage(data.image || "");
        setStatus(data.status || "draft");
        setCategory(data.category || "");
        setMetaTitle(data.seo?.metaTitle || "");
        setMetaDescription(data.seo?.metaDescription || "");
        setKeywords(data.seo?.keywords?.join(", ") || "");
      } catch (error) {
        console.error(error);
        toast.error("Failed to load blog post");
      } finally {
        setLoading(false);
      }
    };

    if (blogId) {
      fetchBlog();
    }
  }, [blogId]);

  // Extract plain text for word count
  const extractText = (htmlContent: string): string => {
    if (typeof htmlContent !== "string" || typeof window === "undefined") return "";
    const doc = new DOMParser().parseFromString(htmlContent, "text/html");
    return doc.body.textContent || "";
  };

  const plainText = useMemo(() => {
    if (typeof window === "undefined") return "";
    return extractText(content);
  }, [content]);

  const wordCount = plainText.trim().split(/\s+/).filter((w) => w.length > 0).length;

  // SEO Score Calculation
  const seoScore = useMemo(() => {
    let score = 0;
    if (title.length > 0) score += 10;
    if (title.length >= 30 && title.length <= 60) score += 20;
    else if (title.length > 10) score += 10;

    if (wordCount > 300) score += 30;
    else if (wordCount > 100) score += 15;

    if (metaDescription.length >= 120 && metaDescription.length <= 160) score += 20;
    else if (metaDescription.length > 50) score += 10;

    const firstKeyword = keywords.split(",")[0]?.trim().toLowerCase();
    if (firstKeyword && title.toLowerCase().includes(firstKeyword)) score += 10;

    if (featuredImage) score += 10;

    return Math.min(100, score);
  }, [title, wordCount, metaDescription, keywords, featuredImage]);

  const keywordDensity = useMemo(() => {
    const firstKeyword = keywords.split(",")[0]?.trim().toLowerCase();
    if (!firstKeyword || wordCount === 0) return 0;
    const matches = plainText.toLowerCase().match(new RegExp(firstKeyword, "g"));
    return matches ? (matches.length / wordCount) * 100 : 0;
  }, [keywords, plainText, wordCount]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.addEventListener("load", () => {
      setTempImageSrc(reader.result?.toString() || "");
      setIsCropping(true);
    });
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const onCropComplete = useCallback((croppedArea: any, croppedAreaPixels: any) => {
    setCroppedAreaPixels(croppedAreaPixels);
  }, []);

  const uploadCroppedImage = async () => {
    try {
      if (!croppedAreaPixels) return;

      setIsUploading(true);
      const croppedImageBlob = await getCroppedImg(tempImageSrc, croppedAreaPixels);

      if (!croppedImageBlob) {
        toast.error("Failed to crop image");
        return;
      }

      const file = new File([croppedImageBlob], "featured-image.jpg", { type: "image/jpeg" });
      const formData = new FormData();
      formData.append("image", file);

      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) throw new Error("Upload failed");

      const data = await response.json();
      setFeaturedImage(data.url);
      toast.success("Image uploaded successfully");
      setIsCropping(false);
    } catch (error) {
      console.error(error);
      toast.error("Upload failed");
    } finally {
      setIsUploading(false);
    }
  };

  const handleSubmit = async () => {
    if (!title || !slug) {
      toast.error("Title and Slug are required");
      return;
    }

    if (wordCount < 100) {
      toast.error(`Blog post must have at least 100 words. Current: ${wordCount} words.`);
      return;
    }

    setSaving(true);

    try {
      const payload = {
        title,
        slug,
        content: { html: content },
        excerpt,
        image: featuredImage,
        status,
        category,
        seo: {
          metaTitle: metaTitle || title,
          metaDescription: metaDescription || excerpt,
          keywords: keywords.split(",").map((k) => k.trim()).filter((k) => k),
        },
      };

      const response = await fetch(`/api/blogs/${blogId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to update blog");
      }

      toast.success("Blog updated successfully!");
      router.push("/dashboard/blogs");
    } catch (error: any) {
      toast.error(error.message || "Failed to save blog");
    } finally {
      setSaving(false);
    }
  };

  if (!domLoaded || loading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-brand-blue" />
      </div>
    );
  }

  return (
    <>
      <Toaster richColors position="top-right" />

      <div className="h-[calc(100vh-180px)] overflow-hidden flex flex-col -m-6">
        {/* Header */}
        <header className="flex items-center justify-between px-6 py-3 border-b bg-white shrink-0">
          <div className="flex items-center gap-4">
            <Link
              href="/dashboard/blogs"
              className="p-2 rounded-lg text-gray-400 hover:text-brand-blue hover:bg-brand-blue/5 transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <div>
              <h1 className="text-lg font-semibold text-brand-navy">Edit Blog Post</h1>
              <span
                className={`text-xs px-2 py-0.5 rounded ${
                  status === "published"
                    ? "bg-green-100 text-green-700"
                    : "bg-yellow-100 text-yellow-700"
                }`}
              >
                {status === "published" ? "Published" : "Draft"}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
            >
              <option value="draft">Draft</option>
              <option value="published">Published</option>
            </select>
            <button
              onClick={handleSubmit}
              disabled={saving}
              className="inline-flex items-center gap-2 bg-brand-navy hover:bg-brand-navy/90 text-white rounded-lg px-5 py-2 text-sm font-medium transition-all disabled:opacity-60"
            >
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              {saving ? "Saving..." : "Update Post"}
            </button>
          </div>
        </header>

        {/* Main Content */}
        <div className="flex-1 flex overflow-hidden">
          {/* Left: Editor */}
          <div className="w-full xl:w-[70%] overflow-y-auto p-6 space-y-6">
            {/* Title Input */}
            <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
              <label className="block text-sm font-semibold text-brand-navy mb-2">
                Post Title <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="Enter your blog post title here..."
                className="w-full text-2xl font-bold bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 placeholder:text-gray-400 text-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue transition-all"
                value={title}
                maxLength={100}
                onChange={(e) => {
                  if (e.target.value.length <= 100) {
                    setTitle(e.target.value);
                  }
                }}
              />
              <div className="flex justify-between items-center mt-2">
                <span className="text-xs text-gray-500">
                  This will be the main heading of your blog post
                </span>
                <span
                  className={`text-xs font-medium px-2 py-0.5 rounded ${
                    title.length >= 90
                      ? "bg-red-100 text-red-600"
                      : title.length >= 70
                      ? "bg-yellow-100 text-yellow-600"
                      : "bg-gray-100 text-gray-500"
                  }`}
                >
                  {title.length} / 100
                </span>
              </div>
            </div>

            {/* Rich Text Editor */}
            <RichTextEditor key={blogId} content={content} onChange={(html) => setContent(html)} height={500} />
          </div>

          {/* Right: Sidebar */}
          <div className="w-[30%] border-l bg-gray-50 overflow-y-auto p-4 shrink-0 hidden xl:block">
            {/* Tab Navigation */}
            <div className="flex bg-white rounded-lg p-1 border border-gray-200 mb-4">
              <button
                onClick={() => setActiveTab("settings")}
                className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors ${
                  activeTab === "settings"
                    ? "bg-brand-navy text-white"
                    : "text-gray-600 hover:text-brand-navy"
                }`}
              >
                Settings
              </button>
              <button
                onClick={() => setActiveTab("seo")}
                className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors ${
                  activeTab === "seo"
                    ? "bg-brand-navy text-white"
                    : "text-gray-600 hover:text-brand-navy"
                }`}
              >
                SEO
              </button>
            </div>

            {activeTab === "settings" && (
              <div className="space-y-4">
                {/* Featured Image */}
                <div className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm">
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-sm font-semibold text-brand-navy">Featured Image</label>
                    <span className="text-[10px] text-gray-400">16:9 recommended</span>
                  </div>

                  <div className="border-2 border-dashed border-gray-200 rounded-lg p-4 flex flex-col items-center justify-center gap-2 text-center bg-gray-50 min-h-[100px] relative overflow-hidden group hover:border-brand-blue transition-colors cursor-pointer">
                    {featuredImage ? (
                      <>
                        <img
                          src={featuredImage}
                          alt="Featured"
                          className="w-full h-full object-cover absolute inset-0"
                        />
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                          <button
                            type="button"
                            onClick={() => document.getElementById("image-upload")?.click()}
                            className="px-3 py-1.5 bg-white text-gray-700 rounded-lg text-xs font-medium"
                          >
                            Change
                          </button>
                          <button
                            type="button"
                            onClick={() => setFeaturedImage("")}
                            className="px-3 py-1.5 bg-red-500 text-white rounded-lg text-xs font-medium"
                          >
                            Remove
                          </button>
                        </div>
                      </>
                    ) : (
                      <>
                        <ImageIcon className="h-6 w-6 text-gray-400" />
                        <span className="text-xs text-gray-500">Click to upload</span>
                      </>
                    )}
                    <input
                      id="image-upload"
                      type="file"
                      className="absolute inset-0 opacity-0 cursor-pointer"
                      onChange={handleImageUpload}
                      accept="image/*"
                    />
                  </div>
                </div>

                {/* Slug */}
                <div className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm">
                  <label className="text-sm font-semibold text-brand-navy mb-2 block">Slug (URL)</label>
                  <input
                    value={slug}
                    onChange={(e) => setSlug(e.target.value)}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
                  />
                </div>

                {/* Excerpt */}
                <div className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm">
                  <label className="text-sm font-semibold text-brand-navy mb-2 block">Excerpt</label>
                  <textarea
                    value={excerpt}
                    onChange={(e) => setExcerpt(e.target.value)}
                    rows={3}
                    placeholder="Short summary..."
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
                  />
                </div>

                {/* Category */}
                <div className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm">
                  <label className="text-sm font-semibold text-brand-navy mb-2 block">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/20 bg-white"
                    disabled={loadingCategories}
                  >
                    <option value="">Select a category</option>
                    {categories.map((c) => (
                      <option key={c._id} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

              </div>
            )}

            {activeTab === "seo" && (
              <div className="space-y-4">
                <SeoSidebar
                  score={seoScore}
                  title={metaTitle || title}
                  description={metaDescription || excerpt || "No description"}
                  slug={slug}
                  wordCount={wordCount}
                  keywordDensity={keywordDensity}
                />

                <div className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm space-y-3">
                  <div>
                    <label className="text-sm font-semibold text-brand-navy mb-2 block">
                      Meta Title
                    </label>
                    <input
                      value={metaTitle}
                      onChange={(e) => setMetaTitle(e.target.value)}
                      placeholder="SEO Title (defaults to post title)"
                      className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
                    />
                    <p className="text-xs text-gray-400 text-right mt-1">{metaTitle.length}/60</p>
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-brand-navy mb-2 block">
                      Meta Description
                    </label>
                    <textarea
                      value={metaDescription}
                      onChange={(e) => setMetaDescription(e.target.value)}
                      rows={3}
                      placeholder="SEO Description (defaults to excerpt)"
                      className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
                    />
                    <p className="text-xs text-gray-400 text-right mt-1">
                      {metaDescription.length}/160
                    </p>
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-brand-navy mb-2 block">
                      Keywords
                    </label>
                    <input
                      value={keywords}
                      onChange={(e) => setKeywords(e.target.value)}
                      placeholder="e.g. GST filing, tax compliance, India"
                      className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
                    />
                    <p className="text-xs text-gray-400 mt-1">Comma separated</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Image Cropper Modal */}
      {isCropping && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl overflow-hidden shadow-xl">
            <div className="flex items-center justify-between p-4 border-b">
              <div>
                <h3 className="text-lg font-semibold text-brand-navy">Crop Featured Image</h3>
                <p className="text-sm text-gray-500">Adjust the image to fit 16:9 aspect ratio</p>
              </div>
              <button
                onClick={() => setIsCropping(false)}
                className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative w-full h-[400px] bg-black">
              <Cropper
                image={tempImageSrc}
                crop={crop}
                zoom={zoom}
                aspect={16 / 9}
                onCropChange={setCrop}
                onCropComplete={onCropComplete}
                onZoomChange={setZoom}
              />
            </div>

            <div className="p-4 space-y-4 border-t">
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium w-12 text-gray-600">Zoom</span>
                <input
                  type="range"
                  value={zoom}
                  min={1}
                  max={3}
                  step={0.1}
                  onChange={(e) => setZoom(Number(e.target.value))}
                  className="flex-1"
                />
              </div>

              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setIsCropping(false)}
                  className="px-4 py-2 border border-gray-200 text-gray-600 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={uploadCroppedImage}
                  disabled={isUploading}
                  className="px-4 py-2 bg-brand-navy text-white rounded-lg text-sm font-medium hover:bg-brand-navy/90 transition-colors disabled:opacity-60 flex items-center gap-2"
                >
                  {isUploading && <Loader2 className="h-4 w-4 animate-spin" />}
                  {isUploading ? "Uploading..." : "Apply & Upload"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
