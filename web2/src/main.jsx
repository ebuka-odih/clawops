import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { FlowProvider } from './context/FlowContext'
import { RouterProvider } from './router'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider>
      <FlowProvider>
        <App />
      </FlowProvider>
    </RouterProvider>
  </StrictMode>,
)
