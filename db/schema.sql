CREATE TABLE IF NOT EXISTS vehicles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    doca TEXT NOT NULL,
    carga TEXT NOT NULL,
    placa TEXT NOT NULL UNIQUE,
    temperatura TEXT NOT NULL,
    lacre TEXT NOT NULL,
    status TEXT NOT NULL,
    ocorrencia TEXT DEFAULT 'Nenhuma',
    perfil TEXT NOT NULL,
    tipo TEXT NOT NULL,
    driver_id TEXT, -- Ou UUID se você tiver uma tabela de drivers no Supabase
    data_chegada TEXT, -- Ou TIMESTAMP WITH TIME ZONE
    data_agendamento TEXT, -- Ou TIMESTAMP WITH TIME ZONE
    container_number TEXT
);

-- Opcional: Para manter os dados iniciais que você já tem no código
-- INSERT INTO vehicles (doca, carga, placa, temperatura, lacre, status, ocorrencia, perfil, tipo, driver_id, data_chegada, data_agendamento, container_number) VALUES
-- ('Doca 01', 'Carga A', 'ABC1234', 'Mista', 'L123', 'Em-Descarga', 'Nenhuma', 'Normal', 'Abastecimento CD', 'driver-1', '01/01/2024 10:00:00', '01/01/2024 09:00:00', NULL),
-- ('Doca 02', 'Carga B', 'DEF5678', 'Congelado', 'L456', 'Pátio', 'Nenhuma', 'Urgente', 'Abastecimento CD', 'driver-2', '02/01/2024 11:00:00', '02/01/2024 10:00:00', NULL),
-- ('Doca 03', 'Carga C', 'GHI9012', 'Resfriado', 'L789', 'Finalizado', 'Nenhuma', 'Normal', 'Abastecimento CD', 'driver-3', '03/01/2024 12:00:00', '03/01/2024 11:00:00', NULL),
-- ('Doca 04', 'Carga D', 'JKL3456', 'Congelado', 'L101', 'Pátio', 'Nenhuma', 'Normal', 'Abastecimento CD', 'driver-4', '04/01/2024 13:00:00', '04/01/2024 12:00:00', NULL),
-- ('Doca 05', 'Carga E', 'MNO7890', 'Resfriado', 'L112', 'Em-Descarga', 'Nenhuma', 'Normal', 'Abastecimento CD', 'driver-5', '05/01/2024 14:00:00', '05/01/2024 13:00:00', NULL),
-- ('Doca 06', 'Carga F', 'PQR1234', 'Seca', 'L131', 'Pátio', 'Nenhuma', 'Kit Festa', 'Kit Festa', 'driver-6', '06/01/2024 15:00:00', '06/01/2024 14:00:00', NULL),
-- ('Doca 07', 'Carga G', 'XYZ9876', 'Congelado', 'L142', 'Em-Descarga', 'Nenhuma', 'Conteiner', 'Abastecimento CD', 'driver-7', '07/01/2024 16:00:00', '07/01/2024 15:00:00', 'CONT001');

-- Opcional: Crie uma tabela de drivers se você quiser vincular por chave estrangeira
CREATE TABLE IF NOT EXISTS drivers (
    id TEXT PRIMARY KEY, -- Use TEXT para corresponder ao seu driverId existente
    full_name TEXT NOT NULL,
    whatsapp TEXT,
    state TEXT,
    city TEXT,
    carrier TEXT
);

-- INSERT INTO drivers (id, full_name, whatsapp, state, city, carrier) VALUES
-- ('driver-1', 'John Doe', '11999999999', 'SP', 'São Paulo', 'Transportadora X'),
-- ('driver-2', 'Jane Smith', '21988888888', 'RJ', 'Rio de Janeiro', 'Transportadora Y'),
-- ('driver-3', 'Robert Jones', '31977777777', 'MG', 'Belo Horizonte', 'Transportadora Z'),
-- ('driver-4', 'Emily Brown', '41966666666', 'PR', 'Curitiba', 'Transportadora W'),
-- ('driver-5', 'Michael Davis', '51955555555', 'RS', 'Porto Alegre', 'Transportadora V'),
-- ('driver-6', 'Jessica Wilson', '61944444444', 'DF', 'Brasília', 'Transportadora U'),
-- ('driver-7', 'Carlos Alberto', '71933333333', 'BA', 'Salvador', 'Transportadora Alfa');
