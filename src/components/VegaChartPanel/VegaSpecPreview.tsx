import type { VisualizationSpec } from "vega-embed"

import { useState } from "react"

import { VegaChart } from "./VegaChart"

interface VegaSpecPreviewProps {
  spec: VisualizationSpec
}

export const VegaSpecPreview: React.FC<VegaSpecPreviewProps> = ({ spec }) => {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(spec, null, 2))
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error("Failed to copy:", err)
    }
  }

  return (
    <div className="flex flex-col gap-4 h-full">
      <div className="flex items-center justify-center flex-1 bg-gray-50 border border-gray-200 rounded-lg p-5">
        <VegaChart spec={spec} />
      </div>

      <button
        className="card-gray text-gray-700 font-medium px-3 py-2 cursor-pointer hover:bg-gray-100 text-xs"
        onClick={handleCopy}
        type="button"
      >
        {copied ? "✓ Copied!" : "Copy JSON Specification"}
      </button>
    </div>
  )
}
