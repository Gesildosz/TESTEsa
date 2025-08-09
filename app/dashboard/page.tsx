"use client"

import { useState, useEffect, useMemo } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Truck, Snowflake, Thermometer, PartyPopper, ParkingSquare, CheckCircle, AlertTriangle } from "lucide-react"
import Link from "next/link"
import { DashboardHeader } from "@/components/dashboard-header"
import { VehicleTable } from "@/components/vehicle-table"
import { AddVehicleForm } from "@/components/add-vehicle-form"
import type { Vehicle } from "@/types/vehicle"
import type { DriverData } from "@/types/driver"
import type { OccurrenceDetail } from "@/types/occurrence"
import { toast } from "@/hooks/use-toast"
import { normalizeString } from "@/lib/utils"
import { isToday, parse } from "date-fns"
import { useUserRole } from "@/components/user-role-context"
import { createClient } from "@/lib/supabase/client"

export default function DashboardPage() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([])
  const [drivers, setDrivers] = useState<DriverData[]>([])
  const [activeOccurrencesCount, setActiveOccurrencesCount] = useState(0)
  const { role } = useUserRole()

  useEffect(() => {
    const fetchInitialData = async () => {
      const supabase = createClient()

      // Fetch vehicles
      const { data: vehiclesData, error: vehiclesError } = await supabase.from("vehicles").select("*")
      if (vehiclesError) {
        console.error("Error fetching vehicles:", vehiclesError)
        toast({
          title: "Erro ao carregar veículos",
          description: "Não foi possível carregar os dados dos veículos do Supabase.",
          variant: "destructive",
        })
      } else {
        // Atualizar o status de ocorrência dos veículos com base nas ocorrências salvas no localStorage (temporário)
        // Esta parte ainda usa localStorage para ocorrências. Você precisará migrar as ocorrências para o Supabase também.
        const storedOccurrencesString = localStorage.getItem("occurrences_data")
        const loadedOccurrences: OccurrenceDetail[] = storedOccurrencesString ? JSON.parse(storedOccurrencesString) : []
        const vehiclesWithOccurrenceStatus = (vehiclesData as Vehicle[]).map((vehicle) => {
          const hasOccurrence = loadedOccurrences.some((occ) => occ.placa === vehicle.placa)
          return {
            ...vehicle,
            ocorrencia: hasOccurrence ? "Registrada" : "Nenhuma",
          }
        })
        setVehicles(vehiclesWithOccurrenceStatus)

        // Contar apenas as ocorrências do dia atual para o dashboard
        const today = new Date()
        const currentDayOccurrences = loadedOccurrences.filter((occ) => {
          const occDate = parse(occ.timestamp, "dd/MM/yyyy HH:mm:ss", new Date())
          return isToday(occDate)
        })
        setActiveOccurrencesCount(currentDayOccurrences.length)
      }

      // Fetch drivers
      const { data: driversData, error: driversError } = await supabase.from("drivers").select("*")
      if (driversError) {
        console.error("Error fetching drivers:", driversError)
        toast({
          title: "Erro ao carregar motoristas",
          description: "Não foi possível carregar os dados dos motoristas do Supabase.",
          variant: "destructive",
        })
      } else {
        setDrivers(driversData as DriverData[])
      }
    }

    fetchInitialData()
  }, [])

  const counts = useMemo(() => {
    const initialCounts = {
      descarga: 0,
      congelado: 0,
      resfriado: 0,
      kitFesta: 0,
      emDescargaStatus: 0,
      patioStatus: 0,
      finalizadoStatus: 0,
    }

    initialCounts.descarga = vehicles.length

    return vehicles.reduce((acc, vehicle) => {
      if (normalizeString(vehicle.temperatura || "") === normalizeString("Congelado")) {
        acc.congelado += 1
      }
      if (normalizeString(vehicle.temperatura || "") === normalizeString("Resfriado")) {
        acc.resfriado += 1
      }
      if (normalizeString(vehicle.tipo || "") === normalizeString("Kit Festa")) {
        acc.kitFesta += 1
      }

      if (normalizeString(vehicle.status || "") === normalizeString("Em-Descarga")) {
        acc.emDescargaStatus += 1
      }
      if (normalizeString(vehicle.status || "") === normalizeString("Pátio")) {
        acc.patioStatus += 1
      }
      if (normalizeString(vehicle.status || "") === normalizeString("Finalizado")) {
        acc.finalizadoStatus += 1
      }
      return acc
    }, initialCounts)
  }, [vehicles])

  const handleAddVehicle = async (
    newVehicleData: Omit<Vehicle, "id" | "status" | "ocorrencia" | "driverId"> & {
      dataChegada: string
      dataAgendamento: string
      containerNumber?: string
    },
    newDriverData?: Omit<DriverData, "id">,
  ) => {
    const supabase = createClient()
    let driverId: string | undefined = undefined

    if (
      newDriverData &&
      (newDriverData.fullName ||
        newDriverData.whatsapp ||
        newDriverData.state ||
        newDriverData.city ||
        newDriverData.carrier)
    ) {
      const newDriver: Omit<DriverData, "id"> = {
        fullName: newDriverData.fullName || "",
        whatsapp: newDriverData.whatsapp || "",
        state: newDriverData.state || "",
        city: newDriverData.city || "",
        carrier: newDriverData.carrier || "",
      }
      const { data: insertedDriver, error: driverError } = await supabase.from("drivers").insert(newDriver).select()

      if (driverError) {
        console.error("Error inserting driver:", driverError)
        toast({
          title: "Erro ao adicionar motorista",
          description: "Não foi possível adicionar o motorista ao Supabase.",
          variant: "destructive",
        })
        return
      }
      driverId = insertedDriver[0].id
      setDrivers((prevDrivers) => [...prevDrivers, insertedDriver[0]])
    }

    const newVehicle: Omit<Vehicle, "id" | "ocorrencia"> = {
      doca: newVehicleData.doca,
      carga: newVehicleData.carga,
      placa: newVehicleData.placa,
      temperatura: newVehicleData.temperatura,
      lacre: newVehicleData.lacre,
      status: "Pátio", // Status inicial
      perfil: newVehicleData.perfil,
      tipo: newVehicleData.tipo,
      driverId: driverId,
      dataChegada: newVehicleData.dataChegada,
      dataAgendamento: newVehicleData.dataAgendamento,
      containerNumber: newVehicleData.containerNumber,
    }

    const { data: insertedVehicle, error: vehicleError } = await supabase.from("vehicles").insert(newVehicle).select()

    if (vehicleError) {
      console.error("Error inserting vehicle:", vehicleError)
      toast({
        title: "Erro ao adicionar veículo",
        description: "Não foi possível adicionar o veículo ao Supabase.",
        variant: "destructive",
      })
      return
    }

    setVehicles((prevVehicles) => [...prevVehicles, { ...insertedVehicle[0], ocorrencia: "Nenhuma" }])
    toast({
      title: "Veículo Adicionado!",
      description: `Placa: ${insertedVehicle[0].placa} - Doca: ${insertedVehicle[0].doca}`,
    })
  }

  const handleRemoveVehicle = async (id: string, placa: string) => {
    if (role === "viewer") {
      toast({
        title: "Acesso Negado",
        description: "Você não tem permissão para remover veículos.",
        variant: "destructive",
      })
      return
    }

    const supabase = createClient()
    const { error } = await supabase.from("vehicles").delete().eq("id", id)

    if (error) {
      console.error("Error removing vehicle:", error)
      toast({
        title: "Erro ao remover veículo",
        description: "Não foi possível remover o veículo do Supabase.",
        variant: "destructive",
      })
      return
    }

    setVehicles((prevVehicles) => prevVehicles.filter((vehicle) => vehicle.id !== id))
    toast({
      title: "Veículo Removido!",
      description: `O veículo de placa ${placa} foi removido com sucesso.`,
      variant: "destructive",
    })
  }

  return (
    <div className="flex flex-col gap-6 p-4 md:p-6">
      <DashboardHeader />

      {role && (
        <Card className="mb-4">
          <CardHeader>
            <CardTitle>Bem-vindo!</CardTitle>
            <CardDescription>
              Você está logado como:{" "}
              <span className="font-semibold text-primary">{role.charAt(0).toUpperCase() + role.slice(1)}</span>
            </CardDescription>
          </CardHeader>
        </Card>
      )}

      <section>
        <h2 className="text-xl font-semibold mb-4 text-center">Visão do Recebimento CD</h2>
        <div className="grid gap-4 grid-cols-2 md:grid-cols-4">
          <Link href="/dashboard/recebimento/descarga" className="cursor-pointer">
            <Card className="bg-amber-500 text-white">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-white">Descarga</CardTitle>
                <Truck className="h-6 w-6 text-white" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white">{counts.descarga}</div>
                <p className="text-xs text-white">Veículos registrados</p>
              </CardContent>
            </Card>
          </Link>
          <Link href="/dashboard/temperatura/congelado" className="cursor-pointer">
            <Card className="bg-blue-700 text-white">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-white">Congelado</CardTitle>
                <Snowflake className="h-6 w-6 text-white" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white">{counts.congelado}</div>
                <p className="text-xs text-white">Veículos</p>
              </CardContent>
            </Card>
          </Link>
          <Link href="/dashboard/temperatura/resfriado" className="cursor-pointer">
            <Card className="bg-green-700 text-white">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-white">Resfriado</CardTitle>
                <Thermometer className="h-6 w-6 text-white" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white">{counts.resfriado}</div>
                <p className="text-xs text-white">Veículos</p>
              </CardContent>
            </Card>
          </Link>
          <Link href="/dashboard/tipo/kit-festa" className="cursor-pointer">
            <Card className="bg-purple-600 text-white">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-white">Kit Festa / Festivo</CardTitle>
                <PartyPopper className="h-6 w-6 text-white" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white">{counts.kitFesta}</div>
                <p className="text-xs text-white">Pedidos especiais</p>
              </CardContent>
            </Card>
          </Link>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4 text-center">Status dos Veículos</h2>
        <div className="grid gap-4 grid-cols-2 md:grid-cols-4">
          <Link href="/dashboard/status/em-descarga" className="cursor-pointer">
            <Card className="bg-green-700 text-white">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-white">Em-Descarga</CardTitle>
                <Truck className="h-6 w-6 text-white" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{counts.emDescargaStatus}</div>
                <p className="text-xs text-white">Veículos atualmente</p>
              </CardContent>
            </Card>
          </Link>
          <Link href="/dashboard/status/patio" className="cursor-pointer">
            <Card className="bg-red-700 text-white">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-white">Pátio</CardTitle>
                <ParkingSquare className="h-6 w-6 text-white" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{counts.patioStatus}</div>
                <p className="text-xs text-white">Veículos aguardando</p>
              </CardContent>
            </Card>
          </Link>
          <Link href="/dashboard/status/finalizado" className="cursor-pointer">
            <Card className="bg-lime-500 text-white">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-white">Finalizado</CardTitle>
                <CheckCircle className="h-6 w-6 text-white" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{counts.finalizadoStatus}</div>
                <p className="text-xs text-white">Veículos hoje</p>
              </CardContent>
            </Card>
          </Link>
          <Link href="/dashboard/status/ocorrencia/list" className="cursor-pointer">
            <Card className="bg-purple-900 text-white">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-white">Ocorrência</CardTitle>
                <AlertTriangle className="h-6 w-6 text-white" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{activeOccurrencesCount}</div>
                <p className="text-xs text-white">Eventos registrados</p>
              </CardContent>
            </Card>
          </Link>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4 text-center">Recebimento & Expedição</h2>
        <VehicleTable
          vehicles={vehicles}
          setVehicles={setVehicles}
          onRemoveVehicle={handleRemoveVehicle}
          drivers={drivers}
          userRole={role}
        />
      </section>

      {(role === "admin" || role === "supervisor") && (
        <section>
          <h2 className="text-xl font-semibold mb-4 text-center">Adicionar Veículo</h2>
          <AddVehicleForm onAddVehicle={handleAddVehicle} />
        </section>
      )}

      <footer className="mt-8 text-center text-sm text-muted-foreground">
        <p>Recebimento e Expedição, Tel. (71) 9-8523-2835</p>
        <p>Salvador Bahia CD 910</p>
      </footer>
    </div>
  )
}
