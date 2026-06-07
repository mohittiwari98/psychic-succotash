import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { AppContextProvider } from './context/AppContext.jsx'
import { FarmerProvider } from './context/FarmerContext.jsx'

createRoot(document.getElementById('root')).render(
  
    <BrowserRouter>
      <AppContextProvider>
        <FarmerProvider>
          <App />
        </FarmerProvider>
      </AppContextProvider>
    </BrowserRouter>,
  
)
