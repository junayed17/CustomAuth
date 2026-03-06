import './App.css'
import { Outlet, RouterProvider } from 'react-router'
import router from './provider/routerProvider'
import { AuthProvider } from './auth/AuthContext'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

function App() {

  return (
    <AuthProvider>
      <RouterProvider router={router}>
        <Outlet/>
      </RouterProvider>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </AuthProvider>
  )
}

export default App
