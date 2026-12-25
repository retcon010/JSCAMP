import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import Home from './Home.jsx'
import './app.css'

const isJobsPage = /(?:empleos|detalles)\.html$/.test(window.location.pathname)
const Page = isJobsPage ? App : Home

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Page />
  </React.StrictMode>,
)
