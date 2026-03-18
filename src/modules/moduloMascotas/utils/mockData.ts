import type {
  Mascota,
  MetricaMascota,
  HistorialClinico,
  Vacuna,
} from "../types/mascota";
import { Stethoscope, HeartPulse, Syringe, AlertCircle } from "lucide-react";

export const metricasMascotas: MetricaMascota[] = [
  {
    titulo: "Total Mascotas",
    valor: 342,
    cambio: 12.5,
    icono: HeartPulse,
    color: "#10B981",
  },
  {
    titulo: "Consultas del Mes",
    valor: 127,
    cambio: 8.3,
    icono: Stethoscope,
    color: "#3B82F6",
  },
  {
    titulo: "Vacunas Aplicadas",
    valor: 89,
    cambio: 15.7,
    icono: Syringe,
    color: "#8B5CF6",
  },
  {
    titulo: "Alertas Activas",
    valor: 14,
    cambio: -5.2,
    icono: AlertCircle,
    color: "#EF4444",
  },
];

export const mascotasMock: Mascota[] = [
  {
    id: "1",
    nombre: "Max",
    especie: "Perro",
    especieID: 1,
    raza: "Labrador",
    razaID: 1,
    edad: 3,
    clienteId: "C001",
    clienteNombre: "Juan Pérez",
    estado: "Activa",
    estadoID: 1,
    fechaRegistro: "2024-01-15",
  },
  {
    id: "2",
    nombre: "Luna",
    especie: "Gato",
    especieID: 2,
    raza: "Siamés",
    razaID: 2,
    edad: 2,
    clienteId: "C002",
    clienteNombre: "María González",
    estado: "Activa",
    estadoID: 1,
    fechaRegistro: "2024-03-20",
  },
  {
    id: "3",
    nombre: "Rocky",
    especie: "Perro",
    especieID: 1,
    raza: "Bulldog",
    razaID: 3,
    edad: 5,
    clienteId: "C003",
    clienteNombre: "Carlos Ramírez",
    estado: "Activa",
    estadoID: 1,
    fechaRegistro: "2023-08-10",
  },
  {
    id: "4",
    nombre: "Miau",
    especie: "Gato",
    especieID: 2,
    raza: "Persa",
    razaID: 4,
    edad: 4,
    clienteId: "C004",
    clienteNombre: "Ana Soto",
    estado: "Activa",
    estadoID: 1,
    fechaRegistro: "2023-11-05",
  },
  {
    id: "5",
    nombre: "Toby",
    especie: "Perro",
    especieID: 1,
    raza: "Beagle",
    razaID: 5,
    edad: 6,
    clienteId: "C005",
    clienteNombre: "Luis Mora",
    estado: "Inactiva",
    estadoID: 2,
    fechaRegistro: "2022-05-18",
  },
];

export const chartEspecies = [
  { name: "Perros", value: 198, fill: "#3B82F6" },
  { name: "Gatos", value: 124, fill: "#8B5CF6" },
  { name: "Otros", value: 20, fill: "#10B981" },
];

export const chartConsultas = [
  { name: "Jul", uv: 85, pv: 42 },
  { name: "Ago", uv: 92, pv: 38 },
  { name: "Sep", uv: 78, pv: 51 },
  { name: "Oct", uv: 105, pv: 47 },
  { name: "Nov", uv: 98, pv: 55 },
  { name: "Dic", uv: 127, pv: 89 },
];

export const historialMock: HistorialClinico[] = [
  {
    id: "H001",
    mascotaId: "1",
    fecha: "2024-11-20",
    tipo: "Consulta",
    diagnostico: "Revisión general - Estado saludable",
    veterinario: "Dr. Villalobos",
    peso: 28.5,
    temperatura: 38.3,
    observaciones:
      "Mascota en excelente condición física. Se recomienda mantener dieta balanceada.",
    archivos: ["examenes_sangre_nov2024.pdf", "radiografia_cadera.jpg"],
  },
  {
    id: "H002",
    mascotaId: "2",
    fecha: "2024-11-18",
    tipo: "Vacuna",
    diagnostico: "Vacuna antirrábica aplicada",
    veterinario: "Dra. Morales",
    peso: 4.2,
    temperatura: 38.1,
    observaciones: "Aplicación sin complicaciones. Monitorear 24 horas.",
    archivos: ["certificado_vacuna_antirrabica.pdf"],
  },
  {
    id: "H003",
    mascotaId: "3",
    fecha: "2024-11-15",
    tipo: "Tratamiento",
    diagnostico: "Tratamiento para alergia cutánea",
    veterinario: "Dr. Villalobos",
    peso: 22.8,
    temperatura: 38.7,
    observaciones:
      "Presenta enrojecimiento en zona abdominal. Se prescribe antihistamínico por 7 días.",
    archivos: ["fotos_lesion_cutanea.jpg", "receta_tratamiento.pdf"],
  },
];

export const vacunasMock: Vacuna[] = [
  {
    id: "V001",
    mascotaId: "1",
    tipoVacuna: "Antirrábica",
    fechaAplicacion: "2024-10-10",
    proximaDosis: "2025-10-10",
    veterinario: "Dr. Villalobos",
  },
  {
    id: "V002",
    mascotaId: "2",
    tipoVacuna: "Triple Felina",
    fechaAplicacion: "2024-09-05",
    proximaDosis: "2025-09-05",
    veterinario: "Dra. Morales",
  },
  {
    id: "V003",
    mascotaId: "3",
    tipoVacuna: "Parvovirus",
    fechaAplicacion: "2024-08-22",
    proximaDosis: "2025-08-22",
    veterinario: "Dr. Villalobos",
  },
];
