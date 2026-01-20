export enum Status {
  IDLE = "idle",
  STREAMING = "streaming",
  DONE = "done",
  ERROR = "error",
}

export const HARDCODED_DATA = [
  { region: "Almaty", revenue: 120 },
  { region: "Astana", revenue: 90 },
  { region: "Shymkent", revenue: 70 },
]

export const colors: Record<Status, string> = {
  done: "text-green-600",
  error: "text-red-600",
  idle: "text-gray-500",
  streaming: "text-blue-600",
}
