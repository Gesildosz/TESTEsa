"use client"

import { useState, useEffect, useCallback } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useUserRole } from "@/components/user-role-context"
import { useToast } from "@/components/ui/use-toast"

const ACCESS_CODE = "220001228"
const ACCESS_CODE_STORAGE_KEY = "access_code_validated"

export function RoleSelectionOverlay() {
  const { role, setRole } = useUserRole()
  const { toast } = useToast()
  const [isOpen, setIsOpen] = useState(false)
  const [accessCode, setAccessCode] = useState<string>("")
  const [hasAccessCodeValidated, setHasAccessCodeValidated] = useState<boolean>(false)

  useEffect(() => {
    const storedAccessCodeValidated = localStorage.getItem(ACCESS_CODE_STORAGE_KEY)
    if (storedAccessCodeValidated === "true") {
      setHasAccessCodeValidated(true)
    }

    // Abrir o diálogo se o código de acesso não foi validado OU se o perfil não foi selecionado
    if (!storedAccessCodeValidated || !role) {
      setIsOpen(true)
    } else {
      setIsOpen(false) // Fechar se o perfil já estiver definido e o código validado
    }
  }, [role])

  const handleAccessCodeSubmit = useCallback(() => {
    if (accessCode === ACCESS_CODE) {
      setHasAccessCodeValidated(true)
      localStorage.setItem(ACCESS_CODE_STORAGE_KEY, "true")
      setRole("admin") // Atribui o perfil de administrador automaticamente
      setIsOpen(false) // Fecha o diálogo
      toast({
        title: "Acesso Concedido",
        description: "Código de acesso validado. Você acessou como Administrador.",
        variant: "default",
      })
    } else {
      toast({
        title: "Erro de Acesso",
        description: "Código de acesso incorreto. Tente novamente.",
        variant: "destructive",
      })
    }
  }, [accessCode, setRole, toast])

  // Esta função impede o fechamento do diálogo se o acesso não estiver totalmente concedido
  const handleDialogChange = (openState: boolean) => {
    if (!openState && (!role || !hasAccessCodeValidated)) {
      // Se tentar fechar, mas o acesso não estiver totalmente concedido, impede o fechamento
      setIsOpen(true)
    } else {
      setIsOpen(openState)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleDialogChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{hasAccessCodeValidated ? "Selecione seu Perfil" : "Acesso Restrito"}</DialogTitle>
          <DialogDescription>Por favor, insira o código de acesso para prosseguir.</DialogDescription>
        </DialogHeader>

        {!hasAccessCodeValidated ? (
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="accessCode" className="text-right">
                Código
              </Label>
              <Input
                id="accessCode"
                type="password"
                value={accessCode}
                onChange={(e) => setAccessCode(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === "Enter") {
                    handleAccessCodeSubmit()
                  }
                }}
                className="col-span-3"
              />
            </div>
            <Button onClick={handleAccessCodeSubmit}>Entrar</Button>
          </div>
        ) : null}
      </DialogContent>
    </Dialog>
  )
}
