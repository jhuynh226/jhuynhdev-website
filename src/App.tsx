import { Routes, Route } from 'react-router'
import { HomePage } from './pages/HomePage/HomePage.tsx'
import { PortfolioPage } from './pages/PortfolioPage/PortfolioPage.tsx'
import { ResumePage } from './pages/ResumePage/ResumePage.tsx'
import { UpdatesPage } from './pages/UpdatesPage/UpdatesPage.tsx'
import { ContactPage } from './pages/ContactPage/ContactPage.tsx'
import { ErrorPage } from './pages/ErrorPage/ErrorPage.tsx'
import { AimPage } from './pages/AimPage/AimPage.tsx'
import { StatsPage } from './pages/StatsPage/StatsPage.tsx'
import './App.css'

function App() {

  return (
    <Routes>
      <Route 
        index
        element={<HomePage />}
      />

      <Route
        path="portfolio"
        element={<PortfolioPage />}
      />


      <Route
        path="resume"
        element={<ResumePage />}
      />

      <Route 
        path="updates"
        element={<UpdatesPage />}
      />

      <Route
        path="contact"
        element={<ContactPage />}
      />

      <Route
        path="aim"
        element={<AimPage />}
      />


      <Route
        path="stats"
        element={<StatsPage />}
      />

      <Route
        path="*"
        element={<ErrorPage />}
      />
    </Routes>
  )
}

export default App
