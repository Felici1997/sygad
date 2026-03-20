import { BrowserRouter, Routes, Route } from 'react-router-dom'
import AppLayout from './components/layout/AppLayout'
import { ToastProvider } from './hooks/useToast'
import Dashboard from './pages/Dashboard'
import Detention from './pages/Detention'
import FicheDetenu from './pages/FicheDetenu'
import { InvScelles } from './pages/Scelles'
import Auditions from './pages/Auditions'
import Parquet from './pages/Parquet'
import { Arrestations, Documents, Statistiques, Parametres } from './pages/Placeholders'

export default function App() {
  return (
    <ToastProvider>
      <BrowserRouter>
        <AppLayout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/detention" element={<Detention />} />
            <Route path="/detention/:id" element={<FicheDetenu />} />
            <Route path="/arrestations" element={<Arrestations />} />
            <Route path="/documents" element={<Documents />} />
            <Route path="/scelles" element={<InvScelles />} />
            <Route path="/auditions" element={<Auditions />} />
            <Route path="/parquet" element={<Parquet />} />
            <Route path="/statistiques" element={<Statistiques />} />
            <Route path="/parametres" element={<Parametres />} />
          </Routes>
        </AppLayout>
      </BrowserRouter>
    </ToastProvider>
  )
}
