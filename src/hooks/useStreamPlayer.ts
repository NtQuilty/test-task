import type { VisualizationSpec } from "vega-embed"
import type { StreamEvent } from "../types"

import { useCallback, useRef, useState } from "react"

import { Status } from "../constants"
import { vegaParser } from "../utils/vegaParser"

interface UseStreamPlayerReturn {
  status: Status
  streamingOutput: string
  vegaSpec: VisualizationSpec | null
  errorMessage: string
  events: StreamEvent[]
  speed: number
  setErrorMessage: (message: string) => void
  loadEvents: (events: StreamEvent[]) => void
  play: () => void
  stop: () => void
  reset: () => void
  setSpeed: (speed: number) => void
  setStatus: (status: Status) => void
}

export function useStreamPlayer(): UseStreamPlayerReturn {
  const [status, setStatus] = useState<Status>(Status.IDLE)
  const [streamingOutput, setStreamingOutput] = useState<string>("")
  const [vegaSpec, setVegaSpec] = useState<VisualizationSpec | null>(null)
  const [events, setEvents] = useState<StreamEvent[]>([])
  const [errorMessage, setErrorMessage] = useState<string>("")
  const [speed, setSpeed] = useState<number>(1)

  const playIntervalRef = useRef<number | null>(null)
  const currentIndexRef = useRef<number>(0)
  const speedRef = useRef<number>(1)

  const clearPlayInterval = useCallback(() => {
    if (playIntervalRef.current === null) return
    clearInterval(playIntervalRef.current)
    playIntervalRef.current = null
  }, [])

  const getIntervalForSpeed = useCallback((currentSpeed: number) => {
    const baseInterval = Math.random() * 100 + 50
    return baseInterval / currentSpeed
  }, [])

  const processEvent = useCallback(
    (event: StreamEvent) => {
      if (event.event === "token") {
        setStreamingOutput((prev) => {
          const newOutput = prev + event.data.delta
          const spec = vegaParser(newOutput)
          if (spec) {
            setVegaSpec(spec)
          }
          return newOutput
        })
        return
      }

      if (event.event === Status.DONE) {
        setStatus(Status.DONE)
        clearPlayInterval()

        return
      }

      if (event.event === Status.ERROR) {
        setStatus(Status.ERROR)
        setErrorMessage(event.data.message)
        clearPlayInterval()

        return
      }
    },
    [clearPlayInterval]
  )

  const play = useCallback(() => {
    if (events.length === 0 || status === Status.STREAMING) return

    setStatus(Status.STREAMING)

    playIntervalRef.current = window.setInterval(() => {
      if (currentIndexRef.current >= events.length) {
        setStatus(Status.DONE)
        clearPlayInterval()

        return
      }

      const event = events[currentIndexRef.current]
      if (event) {
        processEvent(event)
      }
      currentIndexRef.current += 1
    }, getIntervalForSpeed(speedRef.current))
  }, [events, status, processEvent, clearPlayInterval, getIntervalForSpeed])

  const setSpeedWithUpdate = useCallback(
    (newSpeed: number) => {
      setSpeed(newSpeed)
      speedRef.current = newSpeed

      if (status === Status.STREAMING && playIntervalRef.current !== null) {
        clearPlayInterval()

        playIntervalRef.current = window.setInterval(() => {
          if (currentIndexRef.current >= events.length) {
            setStatus(Status.DONE)
            clearPlayInterval()

            return
          }

          const event = events[currentIndexRef.current]
          if (event) {
            processEvent(event)
          }
          currentIndexRef.current += 1
        }, getIntervalForSpeed(newSpeed))
      }
    },
    [status, events, processEvent, clearPlayInterval, getIntervalForSpeed]
  )

  const stop = useCallback(() => {
    clearPlayInterval()
    setStatus(Status.IDLE)
  }, [clearPlayInterval])

  const loadEvents = useCallback(
    (newEvents: StreamEvent[]) => {
      setEvents(newEvents)
      setStatus(Status.IDLE)
      setStreamingOutput("")
      setVegaSpec(null)
      setErrorMessage("")
      currentIndexRef.current = 0
      speedRef.current = speed
    },
    [speed]
  )

  const reset = useCallback(() => {
    clearPlayInterval()
    setStatus(Status.IDLE)
    setStreamingOutput("")
    setVegaSpec(null)
    setErrorMessage("")
    setEvents([])
    currentIndexRef.current = 0
  }, [clearPlayInterval])

  return {
    errorMessage,
    events,
    loadEvents,
    play,
    reset,
    setErrorMessage,
    setSpeed: setSpeedWithUpdate,
    setStatus,
    speed,
    status,
    stop,
    streamingOutput,
    vegaSpec,
  }
}
