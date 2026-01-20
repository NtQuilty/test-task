import type { VisualizationSpec } from "vega-embed"

import { VegaSpecPreview } from "./VegaSpecPreview"

interface VegaChartPanelProps {
  spec: VisualizationSpec | null
}

export const VegaChartPanel: React.FC<VegaChartPanelProps> = ({ spec }) => {
  return (
    <div className="flex flex-col overflow-hidden">
      <h2 className="section-title">📊 Vega Chart Preview</h2>
      <div className="card flex-1 overflow-auto p-4">
        {spec ? (
          <VegaSpecPreview spec={spec} />
        ) : (
          <div className="flex flex-col items-center justify-center text-gray-400 text-sm gap-3 h-full">
            <div className="text-5xl opacity-30">📈</div>
            <div>Waiting for valid Vega spec...</div>
          </div>
        )}
      </div>
    </div>
  )
}
