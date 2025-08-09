export type UserRole = "admin" | "supervisor" | "viewer" // Renomeado 'manager' para 'supervisor'

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
}
