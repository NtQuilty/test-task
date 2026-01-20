export const nextDelay = (s: number) => {
  const base = Math.random() * 100 + 50
  return base / Math.max(0.1, s)
}
