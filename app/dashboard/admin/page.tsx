'use client'

import { DashboardHeader } from '@/components/dashboard-header'
import { SystemSettingsForm } from '@/components/admin/system-settings-form'
import { UserManagementTable } from '@/components/admin/user-management-table'
import { VehicleTypeManagement } from '@/components/admin/vehicle-type-management'
import { TemperatureThresholdSettings } from '@/components/admin/temperature-threshold-settings'
import { DataCleanupCard } from '@/components/admin/data-cleanup-card'
import { useUserRole, UserRole } from '@/components/user-role-context'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Label } from '@/components/ui/label'
import { Card, CardContent } from '@/components/ui/card'

export default function AdminPage() {
  const { role, setRole } = useUserRole();

  if (role !== 'admin') {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] p-4 text-center">
        <h1 className="text-3xl font-bold text-red-600 mb-4">Acesso Negado</h1>
        <p className="text-lg text-muted-foreground">Você não tem permissão para acessar esta página.</p>
        <p className="text-sm text-muted-foreground mt-2">Por favor, entre em contato com um administrador para obter acesso.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 p-4 md:gap-8 md:p-6">
      <DashboardHeader />

      {/* Seletor de Função para Demonstração */}
      <Card className="p-4">
        <CardContent className="flex flex-col md:flex-row items-center gap-4 p-0">
          <Label htmlFor="user-role-selector" className="text-lg font-semibold">
            Alterar Função (Apenas para Demonstração):
          </Label>
          <Select value={role} onValueChange={(value: UserRole) => setRole(value)}>
            <SelectTrigger id="user-role-selector" className="w-full md:w-[180px]"> {/* Ajuste para largura total em mobile */}
              <SelectValue placeholder="Selecione a Função" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="admin">Administrador</SelectItem>
              <SelectItem value="manager">Gerente</SelectItem>
              <SelectItem value="viewer">Visualizador</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div className="lg:col-span-2 flex flex-col gap-6">
          <UserManagementTable />
          <VehicleTypeManagement />
        </div>
        <div className="flex flex-col gap-6">
          <SystemSettingsForm />
          <TemperatureThresholdSettings />
          <DataCleanupCard />
        </div>
      </div>
    </div>
  )
}
