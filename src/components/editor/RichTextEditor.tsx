"use client"

import { useEffect, useRef, useState } from 'react'

declare global {
    interface Window {
        RichTextEditor: any
        RTE_DefaultConfig: any
    }
}

interface RichTextEditorProps {
    content?: string
    onChange?: (content: string) => void
    height?: number
}

export default function RichTextEditor({
    content,
    onChange,
    height = 500
}: RichTextEditorProps) {
    const editorRef = useRef<any>(null)
    const containerRef = useRef<HTMLDivElement>(null)
    const [scriptsLoaded, setScriptsLoaded] = useState(false)
    const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
    const onChangeRef = useRef(onChange)
    const initAttempted = useRef(false)

    useEffect(() => {
        onChangeRef.current = onChange
    }, [onChange])

    useEffect(() => {
        const cssId = 'rte-theme-css'
        if (!document.getElementById(cssId)) {
            const link = document.createElement('link')
            link.id = cssId
            link.rel = 'stylesheet'
            link.href = `/richtexteditor/rte_theme_default.css`
            document.head.appendChild(link)
        }

        if (window.RichTextEditor) {
            setScriptsLoaded(true)
            return
        }

        const rteScript = document.createElement('script')
        rteScript.src = `/richtexteditor/rte.js`
        rteScript.async = false

        rteScript.onload = () => {
            const pluginsScript = document.createElement('script')
            pluginsScript.src = `/richtexteditor/plugins/all_plugins.js`
            pluginsScript.async = false

            pluginsScript.onload = () => {
                setTimeout(() => {
                    setScriptsLoaded(true)
                }, 100)
            }

            document.body.appendChild(pluginsScript)
        }

        document.body.appendChild(rteScript)
    }, [])

    useEffect(() => {
        if (!scriptsLoaded || !containerRef.current || initAttempted.current) {
            return
        }

        if (!window.RichTextEditor) {
            console.log('RichTextEditor not available yet')
            return
        }

        initAttempted.current = true

        try {
            const uploadImage = async (file: File, callback: (url: string) => void) => {
                try {
                    const formData = new FormData()
                    formData.append('image', file)

                    const response = await fetch('/api/upload', {
                        method: 'POST',
                        body: formData
                    })

                    if (!response.ok) {
                        throw new Error('Upload failed')
                    }

                    const data = await response.json()
                    callback(data.url)
                } catch (error) {
                    console.error("Image upload failed:", error)
                }
            }

            editorRef.current = new window.RichTextEditor(containerRef.current, {
                file_upload_handler: uploadImage
            });
            (window as any)._editor = editorRef.current;

            if (content && typeof content === 'string' && content.length > 0) {
                editorRef.current.setHTMLCode(content)
            }

            const checkForChanges = () => {
                if (editorRef.current && onChangeRef.current) {
                    try {
                        const html = editorRef.current.getHTMLCode()
                        onChangeRef.current(html)
                    } catch (e) {
                        // Ignore
                    }
                }
            }

            intervalRef.current = setInterval(checkForChanges, 1000)
            console.log('RichTextEditor initialized successfully')
        } catch (error) {
            console.error('Error initializing RichTextEditor:', error)
            initAttempted.current = false
        }

        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current)
                intervalRef.current = null
            }
        }
    }, [scriptsLoaded])

    return (
        <div className="w-full">
            <div
                ref={containerRef}
                style={{ height: `${height}px`, minHeight: '300px' }}
            />
        </div>
    )
}
