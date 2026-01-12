import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, Link, Links, Route, Routes } from 'react-router-dom'
import { Nosotros } from './pages/Nosotros.jsx'
import { Registro } from './pages/Registro.jsx'
import { Inicio } from './pages/Inicio.jsx'
import { AuthContextProvider } from './contexts/AuthContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthContextProvider>
      <BrowserRouter>

        <nav>
          <Link to="/"> Pagina Principal </Link>
          <Link to="/nosotros"> Sobre nosotros </Link>
          <Link to="/registro" > Registre su cuenta aqui </Link>
          <Link to="/login" > Inicio de Sesion </Link>
        </nav>

        <Routes>
          <Route path='/' element={<App />} />
          <Route path="/nosotros" element={<Nosotros />} />
          <Route path="/registro" element={<Registro />} />
          <Route path="/login" element={<Inicio />} />
        </Routes>
      </BrowserRouter>
    </AuthContextProvider>
  </StrictMode>,
)
