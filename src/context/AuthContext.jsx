import { jwtDecode } from 'jwt-decode'
import { useState } from 'react'
import { AuthContext } from './AuthContextObject'

const readToken = () => {
  const token = localStorage.getItem('token')
  if (!token) return null
  try {
    return jwtDecode(token)
  } catch {
    // token تالف أو منتهي الشكل: امسحه عشان ميبقاش المستخدم "مسجل" بالغلط
    localStorage.removeItem('token')
    return null
  }
}

export default function AuthContextProvider({ children }) {
  // بنقرأ التوكن مرة واحدة وقت الإنشاء، فمفيش لحظة بيبان فيها المستخدم كزائر وهو مسجل
  const [loginData, setLoginData] = useState(readToken)

  const saveLogingData = () => setLoginData(readToken())

  const logout = () => {
    localStorage.removeItem('token')
    setLoginData(null)
  }

  return (
    <AuthContext.Provider value={{ loginData, saveLogingData, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
