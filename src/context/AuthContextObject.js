import { createContext } from 'react'

export const AuthContext = createContext({
  loginData: null,
  saveLogingData: () => {},
  logout: () => {},
})
