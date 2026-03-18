"use client"

import { AlertCircle, CheckCircle, Smartphone } from "lucide-react"

interface SeoSidebarProps {
    score: number
    title: string
    description: string
    slug: string
    wordCount: number
    keywordDensity: number
}

export default function SeoSidebar({
    score = 0,
    title = "",
    description = "",
    slug = "",
    wordCount = 0,
    keywordDensity = 0
}: SeoSidebarProps) {

    const getScoreColor = (s: number) => {
        if (s >= 80) return "bg-green-500"
        if (s >= 50) return "bg-yellow-500"
        return "bg-red-500"
    }

    const getScoreTextColor = (s: number) => {
        if (s >= 80) return "text-green-500"
        if (s >= 50) return "text-yellow-500"
        return "text-red-500"
    }

    return (
        <div className="space-y-4">
            {/* Overall Score */}
            <div className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm">
                <div className="flex justify-between items-center mb-2">
                    <h3 className="text-sm font-semibold text-brand-navy">SEO Score</h3>
                    <span className={`text-sm font-bold px-2 py-1 rounded text-white ${getScoreColor(score)}`}>
                        {score}/100
                    </span>
                </div>
                <p className="text-xs text-gray-500 mb-3">Real-time analysis based on content</p>

                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden mb-4">
                    <div
                        className={`h-full transition-all duration-500 ${getScoreColor(score)}`}
                        style={{ width: `${score}%` }}
                    />
                </div>

                <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                        <span className="text-gray-500">Word Count:</span>
                        <span className="font-semibold text-gray-700">{wordCount}</span>
                    </div>
                    <div className="flex justify-between text-xs">
                        <span className="text-gray-500">Keyword Density:</span>
                        <span className={`font-semibold ${keywordDensity > 2.5 ? "text-red-500" : "text-green-600"}`}>
                            {keywordDensity.toFixed(1)}%
                        </span>
                    </div>
                </div>
            </div>

            {/* Search Preview */}
            <div className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm">
                <div className="flex items-center gap-2 mb-3">
                    <Smartphone className="h-4 w-4 text-gray-500" />
                    <h3 className="text-sm font-semibold text-brand-navy">Google Preview</h3>
                </div>

                <div className="bg-gray-50 p-3 rounded-lg border">
                    <div className="flex items-center gap-2 text-xs mb-1">
                        <div className="w-5 h-5 rounded-full bg-brand-blue/10 flex items-center justify-center text-[9px]">
                            F
                        </div>
                        <div className="flex flex-col">
                            <span className="text-gray-800 text-[11px]">finproconsulting.com</span>
                            <span className="text-gray-400 text-[10px]">https://finproconsulting.com/blog/{slug || 'your-post-slug'}</span>
                        </div>
                    </div>
                    <h4 className="text-[#1a0dab] text-sm font-medium truncate mt-2 hover:underline cursor-pointer">
                        {title || "Blog Title..."}
                    </h4>
                    <p className="text-xs text-[#545454] line-clamp-2 mt-1 leading-relaxed">
                        {description || "Meta description will appear here..."}
                    </p>
                </div>
            </div>

            {/* Checklist */}
            <div className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm">
                <h3 className="text-sm font-semibold text-brand-navy mb-3">SEO Checklist</h3>

                <div className="space-y-2.5">
                    <div className="flex items-center gap-2 text-xs">
                        {title.length > 30 && title.length < 60
                            ? <CheckCircle className="h-4 w-4 text-green-500" />
                            : <AlertCircle className="h-4 w-4 text-yellow-500" />
                        }
                        <span className={title.length > 30 && title.length < 60 ? "text-gray-700" : "text-gray-400"}>
                            Title length (30-60 chars)
                        </span>
                        <span className="ml-auto text-gray-400">{title.length}</span>
                    </div>

                    <div className="flex items-center gap-2 text-xs">
                        {description.length > 120 && description.length < 160
                            ? <CheckCircle className="h-4 w-4 text-green-500" />
                            : <AlertCircle className="h-4 w-4 text-yellow-500" />
                        }
                        <span className={description.length > 120 && description.length < 160 ? "text-gray-700" : "text-gray-400"}>
                            Description (120-160 chars)
                        </span>
                        <span className="ml-auto text-gray-400">{description.length}</span>
                    </div>

                    <div className="flex items-center gap-2 text-xs">
                        {wordCount > 300
                            ? <CheckCircle className="h-4 w-4 text-green-500" />
                            : <AlertCircle className="h-4 w-4 text-yellow-500" />
                        }
                        <span className={wordCount > 300 ? "text-gray-700" : "text-gray-400"}>
                            Content length (&gt;300 words)
                        </span>
                    </div>

                    <div className="flex items-center gap-2 text-xs">
                        {keywordDensity < 2.5
                            ? <CheckCircle className="h-4 w-4 text-green-500" />
                            : <AlertCircle className="h-4 w-4 text-red-500" />
                        }
                        <span className={keywordDensity < 2.5 ? "text-gray-700" : "text-gray-400"}>
                            No keyword stuffing
                        </span>
                    </div>
                </div>
            </div>
        </div>
    )
}
