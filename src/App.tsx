import { Routes, Route } from 'react-router'
import { HomePage } from './pages/HomePage/HomePage.tsx'
import { UpdatesPage } from './pages/UpdatesPage/UpdatesPage.tsx'
import { ContactPage } from './pages/ContactPage/ContactPage.tsx'
import { ErrorPage } from './pages/ErrorPage/ErrorPage.tsx'
import { AimPage } from './pages/AimPage/AimPage.tsx'
import './App.css'

function App() {

  return (
    <Routes>
      <Route 
        index
        element={<HomePage />}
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
        path="*"
        element={<ErrorPage />}
      />
    </Routes>
  )
}

export default App
