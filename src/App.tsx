import { useRef, useState } from "react"

import { ControlButton } from "./components/ControlButton"
import { ErrorMessage } from "./components/ErrorMessage"
import { VegaChartPanel } from "./components/VegaChartPanel/VegaChartPanel"
import { colors, Status } from "./constants"
import { useStreamPlayer } from "./hooks/useStreamPlayer"

import "./index.css"

export const App: React.FC = () => {
  const [loadedFileName, setLoadedFileName] = useState<string | null>(null)

  const fileInputRef = useRef<HTMLInputElement | null>(null)

  const {
    status,
    streamingOutput,
    vegaSpec,
    errorMessage,
    events,
    loadEvents,
    play,
    stop,
    reset,
    setErrorMessage,
    speed,
    setSpeed,
    setStatus,
  } = useStreamPlayer()

  const handleFileLoad = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    handleClearFile()
    setLoadedFileName(file.name)

    const reader = new FileReader()
    reader.onload = (e) => {
      const text = String(e.target?.result)

      try {
        const events = text
          .split("\n")
          .filter((l) => l.trim())
          .map((line) => JSON.parse(line))

        loadEvents(events)
      } catch (err) {
        console.error(err)
        setStatus(Status.ERROR)
        setErrorMessage(`Invalid .jsonl`)
      }
    }
    reader.readAsText(file)
  }

  const handleClearFile = () => {
    setLoadedFileName(null)
    reset()
    setErrorMessage("")

    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  return (
    <div className="h-screen flex flex-col max-w-7xl mx-auto p-5 font-sans">
      <h1 className="text-4xl font-bold tracking-tight mb-6 text-gray-900">AI Explore</h1>

      <div className="flex items-center gap-3 mb-6 p-4 bg-gray-50 border border-gray-200 rounded-lg flex-wrap">
        <label className="cursor-pointer">
          <input
            accept=".jsonl"
            className="hidden"
            disabled={status === "streaming"}
            onChange={handleFileLoad}
            ref={fileInputRef}
            type="file"
          />
          <span className="btn-primary inline-block select-none">📁 Load dump</span>
        </label>

        <ControlButton disabled={events.length === 0 || status !== Status.IDLE} onClick={play} title="▶ Play" />

        <ControlButton disabled={status !== Status.STREAMING} onClick={stop} title="⏸ Stop" />

        <div className="ml-auto text-sm font-medium text-gray-700 flex items-center gap-3">
          <div>
            Status: <strong className={colors[status]}>{status.toUpperCase()}</strong>
          </div>
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-gray-700" htmlFor="speed-select">
              Speed:
            </label>
            <select
              className="px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              onChange={(e) => setSpeed(Number(e.target.value))}
              value={speed}
            >
              <option value={1}>1x</option>
              <option value={2}>2x</option>
            </select>
          </div>
        </div>

        {loadedFileName && (
          <div className="pl-3 border-l border-gray-300 text-sm text-gray-600 flex items-center gap-2">
            <span>
              📄 <span className="font-medium">{loadedFileName}</span>
            </span>
            <button
              className="text-red-500 hover:text-red-700 hover:bg-red-50 rounded px-1.5 py-0.5 transition-colors"
              onClick={handleClearFile}
              title="Remove file"
              type="button"
            >
              ✕
            </button>
          </div>
        )}

        {events.length > 0 && (
          <div className="pl-3 border-l border-gray-300 text-sm text-gray-500">Events: {events.length}</div>
        )}
      </div>

      {status === Status.ERROR && <ErrorMessage message={errorMessage} />}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1 overflow-hidden">
        <div className="flex flex-col overflow-hidden">
          <h2 className="section-title">
            📝 Streaming Output
            {streamingOutput && (
              <span className="text-sm font-normal text-gray-500"> ({streamingOutput.length} chars)</span>
            )}
          </h2>
          <div className="bg-gray-800 rounded-lg shadow-sm flex-1 overflow-auto p-4">
            <span className="text-gray-100 font-mono text-xs leading-relaxed m-0 whitespace-pre-wrap wrap-break-word">
              {streamingOutput}
            </span>
          </div>
        </div>
        <VegaChartPanel spec={vegaSpec} />
      </div>
    </div>
  )
}
