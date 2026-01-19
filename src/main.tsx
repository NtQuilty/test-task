import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "./index.css"
import "modern-normalize"

const rootElement = document.getElementById("root")
if (!rootElement) {
  throw new Error("Root element not found")
}

createRoot(rootElement).render(
  <StrictMode>
    <h1>test-task</h1>
  </StrictMode>
)
