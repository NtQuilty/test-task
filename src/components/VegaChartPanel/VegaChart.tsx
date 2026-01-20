import type { VisualizationSpec } from "vega-embed"

import { VegaEmbed } from "react-vega"

interface VegaChartProps {
  spec: VisualizationSpec
}

export const VegaChart: React.FC<VegaChartProps> = ({ spec }) => {
  return (
    <div className="flex items-center justify-center w-full h-full">
      <VegaEmbed
        options={{
          actions: {
            compiled: false,
            editor: false,
            export: true,
            source: false,
          },
          renderer: "canvas",
          theme: "dark",
        }}
        spec={spec}
      />
    </div>
  )
}
