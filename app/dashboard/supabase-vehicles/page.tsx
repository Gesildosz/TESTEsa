import { createClient } from "@/lib/supabase/server"
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { ArrowLeftIcon } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import type { Vehicle } from "@/types/vehicle"

export default async function SupabaseVehiclesPage() {
  const supabase = createClient()
  const { data: vehicles, error } = await supabase.from("vehicles").select("*")

  if (error) {
    console.error("Error fetching vehicles from Supabase:", error)
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] p-4">
        <h1 className="text-2xl font-bold text-center mb-4">Erro ao carregar veículos do Supabase.</h1>
        <p className="text-muted-foreground">{error.message}</p>
        <Link href="/dashboard">
          <Button variant="outline" className="mt-4 bg-transparent">
            <ArrowLeftIcon className="mr-2 h-4 w-4" />
            Voltar para o Dashboard
          </Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6 p-4 md:p-6 max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4 gap-4">
        <Link href="/dashboard">
          <Button variant="outline" className="w-full sm:w-auto bg-transparent">
            <ArrowLeftIcon className="mr-2 h-4 w-4" />
            Voltar para o Dashboard
          </Button>
        </Link>
        <div className="flex items-center justify-center sm:justify-end gap-4 flex-grow">
          <Image src="/jbs-logo.png" alt="JBS Logo" width={60} height={60} className="object-contain" />
          <h1 className="text-2xl font-bold text-center">Veículos do Supabase</h1>
        </div>
      </div>
      <p className="text-center text-muted-foreground">Lista de veículos carregados diretamente do Supabase.</p>

      <div className="w-full overflow-x-auto border rounded-lg shadow-sm">
        <Table>
          <TableCaption>Lista detalhada dos veículos no Supabase.</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[80px]">Doca</TableHead>
              <TableHead>Carga</TableHead>
              <TableHead>Placa</TableHead>
              <TableHead>Temperatura</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Ocorrência</TableHead>
              <TableHead>Perfil</TableHead>
              <TableHead>Tipo</TableHead>
              <TableHead>Contêiner</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {vehicles.length === 0 ? (
              <TableRow>
                <TableCell colSpan={9} className="h-24 text-center">
                  Nenhum veículo encontrado no Supabase.
                </TableCell>
              </TableRow>
            ) : (
              (vehicles as Vehicle[]).map((vehicle) => (
                <TableRow key={vehicle.id}>
                  <TableCell className="font-medium">{vehicle.doca}</TableCell>
                  <TableCell>{vehicle.carga}</TableCell>
                  <TableCell>{vehicle.placa}</TableCell>
                  <TableCell>{vehicle.temperatura}</TableCell>
                  <TableCell>{vehicle.status}</TableCell>
                  <TableCell>{vehicle.ocorrencia}</TableCell>
                  <TableCell>{vehicle.perfil}</TableCell>
                  <TableCell>{vehicle.tipo}</TableCell>
                  <TableCell>{vehicle.containerNumber || "N/A"}</TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
