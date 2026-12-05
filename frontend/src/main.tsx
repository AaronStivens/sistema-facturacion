
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "./estilos/Inicio.css"
import App from './App.tsx'

// Registrar Service Worker para la PWA
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then((registro) => {
        console.log('PWA: Service Worker registrado correctamente', registro)
      })
      .catch((error) => {
        console.error('Error al registrar el Service Worker:', error)
      })
  })
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
