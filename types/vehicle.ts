export interface Vehicle {
  id: string
  doca: string
  carga: string
  placa: string
  temperatura: string
  lacre: string
  status: string
  ocorrencia: string
  perfil: string
  tipo: string
  driverId?: string // Opcional, para vincular ao motorista
  dataChegada?: string // Data e hora de chegada
  dataAgendamento?: string // Data e hora agendada
  containerNumber?: string // Novo campo para número do contêiner
}
