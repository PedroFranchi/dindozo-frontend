import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from "react-router";
import { TopbarProvider } from './contexts/TopbarContext'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <TopbarProvider>
        <App />
      </TopbarProvider>
    </BrowserRouter>
  </StrictMode>
)
