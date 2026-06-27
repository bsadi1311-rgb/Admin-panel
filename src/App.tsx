import { RouterProvider } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import ThemeProvider from '@/providers/ThemeProvider'
import AuthProvider from '@/providers/AuthProvider'
import { router } from '@/routes/router'

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
      <ToastContainer position="top-right" autoClose={4000} newestOnTop />
    </ThemeProvider>
  )
}

export default App
