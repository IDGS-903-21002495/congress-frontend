import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import { router } from './pages/index.jsx'
import ParticipantState from './context/Participants/ParticipantState.jsx'
import './index.css'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ParticipantState>
      <RouterProvider router={router}></RouterProvider>
    </ParticipantState>
  </StrictMode>,
)
