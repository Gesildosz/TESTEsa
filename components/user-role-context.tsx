"use client" // Esta linha DEVE ser a primeira no arquivo

import type React from "react"
import { createContext, useContext, useState, useEffect, useCallback } from "react"

type UserRole = "admin" | "supervisor" | "viewer" | null

interface UserRoleContextType {
  role: UserRole
  setRole: (role: UserRole) => void
  logout: () => void // Adicionando a função de logout
}

const UserRoleContext = createContext<UserRoleContextType | undefined>(undefined)

const ACCESS_CODE_STORAGE_KEY = "access_code_validated"
const USER_ROLE_STORAGE_KEY = "user_role"

export function UserRoleProvider({ children }: { children: React.ReactNode }) {
  const [role, setRoleState] = useState<UserRole>(null)

  useEffect(() => {
    // Ao carregar, tenta restaurar o perfil do localStorage
    const storedRole = localStorage.getItem(USER_ROLE_STORAGE_KEY)
    if (storedRole) {
      setRoleState(storedRole as UserRole)
    }
  }, [])

  const setRole = useCallback((newRole: UserRole) => {
    setRoleState(newRole)
    if (newRole) {
      localStorage.setItem(USER_ROLE_STORAGE_KEY, newRole)
    } else {
      localStorage.removeItem(USER_ROLE_STORAGE_KEY)
    }
  }, [])

  const logout = useCallback(() => {
    setRole(null) // Limpa o perfil
    localStorage.removeItem(ACCESS_CODE_STORAGE_KEY) // Limpa o código de acesso validado
  }, [setRole])

  return <UserRoleContext.Provider value={{ role, setRole, logout }}>{children}</UserRoleContext.Provider>
}

export function useUserRole() {
  const context = useContext(UserRoleContext)
  if (context === undefined) {
    throw new Error("useUserRole must be used within a UserRoleProvider")
  }
  return context
}
