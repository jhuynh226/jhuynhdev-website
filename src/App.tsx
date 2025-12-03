import { Routes, Route } from 'react-router'
import { HomePage } from './pages/HomePage/HomePage.tsx'
import { UpdatesPage } from './pages/UpdatesPage/UpdatesPage.tsx'
import { ErrorPage } from './pages/ErrorPage/ErrorPage.tsx'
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
        path="*"
        element={<ErrorPage />}
      />
    </Routes>
  )
}

export default App
