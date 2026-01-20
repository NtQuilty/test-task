import type { VisualizationSpec } from "vega-embed"

import { HARDCODED_DATA } from "../constants"

export function vegaParser(text: string): VisualizationSpec | null {
  try {
    const jsonMatch = text.match(/```json\s*([\s\S]*?)\s*```/)
    const jsonText = jsonMatch ? (jsonMatch[1] ?? text) : text

    const parsed = JSON.parse(jsonText)

    if (parsed.mark && parsed.encoding) {
      parsed.data = { values: HARDCODED_DATA }
      return parsed
    }
    return null
  } catch {
    return null
  }
}
