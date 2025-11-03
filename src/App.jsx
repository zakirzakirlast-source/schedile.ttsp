import { Route, Routes } from 'react-router-dom'
import LoginPage from './pages/auth/login'
import SignupPage from './pages/auth/signup'
import ForgotPasswordPage from './pages/auth/forgot-password'

function App() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
    </Routes>
  )
}

export default App
