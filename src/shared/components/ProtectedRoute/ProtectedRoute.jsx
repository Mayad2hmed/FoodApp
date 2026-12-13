import { useContext } from 'react'
import { Navigate } from 'react-router-dom'
import { AuthContext } from '../../../context/AuthContextObject'

// بيحمي الصفحات اللي لازم تسجيل دخول (إضافة/تعديل الوصفات، الكاتيجوري، اليوزرز...)
export default function ProtectedRoute({ children }) {
  const { loginData } = useContext(AuthContext)
  if (loginData) return children
  return <Navigate to="/login" replace />
}
