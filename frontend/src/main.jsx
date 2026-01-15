import { StrictMode } from 'react'                    // es un componente que ayuda a identificar problemas en la aplicación
import { createRoot } from 'react-dom/client' 
import { BrowserRouter } from 'react-router-dom'        // es la nueva forma de renderizar en React 18
import { AuthProvider } from './contexts/AuthContext.jsx'
import App from './App.jsx'
import './styles/index.css' 

createRoot(document.getElementById('root')).render(
  <StrictMode>
      <AuthProvider>
        <BrowserRouter>
          <App/>
        </BrowserRouter>
      </AuthProvider>
  </StrictMode>,
)
