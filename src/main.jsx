import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import APi from './context/APiContext.jsx'
import { ToastContainer } from 'react-toastify'
import { AddTicket } from "./context/AddTicket.jsx";
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <APi>
<AddTicket>
<App />
</AddTicket>
    <ToastContainer position="top-right" />
    </APi>
    </BrowserRouter>
  </StrictMode>,
)
