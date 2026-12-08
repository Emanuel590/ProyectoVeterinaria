<div align="center">

# 🐾 Sistema de Gestión Veterinaria

**Aplicación web para administrar una clínica veterinaria: citas, expedientes, inventario, finanzas y un chatbot con IA para atender clientes.**

![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![DaisyUI](https://img.shields.io/badge/DaisyUI-5A0EF8?style=for-the-badge&logo=daisyui&logoColor=white)

</div>

---

## ✨ Funcionalidades

| Módulo | Qué hace |
|---|---|
| 📅 **Citas** | Agenda con calendario interactivo (`react-big-calendar`) para reservar y gestionar citas. |
| 🐶 **Mascotas y expedientes** | Registro de mascotas, especies, razas, vacunas y su historial clínico. |
| 👥 **Clientes y empleados** | Gestión de dueños, personal y perfiles con roles. |
| 📦 **Inventario y servicios** | Control de productos y catálogo de servicios de la clínica. |
| 💰 **Finanzas** | Dashboard con métricas y gráficos (`recharts`). |
| ✂️ **Campañas de castración** | Organización de campañas comunitarias. |
| 🤖 **Chatbot con IA** | Asistente para clientes con prompt propio, parser de respuestas y un módulo de analíticas del bot. |
| 🔐 **Autenticación** | Login, registro y sesión con token. |

## 🏗️ Arquitectura

El frontend está organizado por **módulos de negocio** (*screaming architecture*): cada módulo tiene sus propios `components`, `hooks`, `services`, `types` y `utils`, así el código se entiende por lo que hace y no por el framework.

```
src/
├── global/        # Componentes, hooks, servicios y estilos compartidos (incluye el chatbot)
├── layouts/       # Layout del cliente y del dashboard (sidebar, tablas, gráficos, calendario)
└── modules/       # moduloCitas, moduloMascotas, moduloFinanzas, moduloInventario, ...
```

Consume una API REST en **.NET**, con tablas hechas con `@tanstack/react-table`, animaciones con `framer-motion` y notificaciones con `react-toastify`.

## 🚀 Cómo correrlo

```bash
git clone https://github.com/Emanuel590/ProyectoVeterinaria.git
cd ProyectoVeterinaria
npm install
cp .env.example .env   # configurar VITE_API_URL con la URL de la API
npm run dev
```

## 👨‍💻 Equipo

Proyecto universitario hecho en equipo con Git Flow (ramas por integrante, `dev` y `main`).

- **Emanuel Pérez** ([@Emanuel590](https://github.com/Emanuel590)): principal contribuidor
- Jeffry Canales Herrera
- Arianna B.
- Joshua

## 📄 Licencia

[MIT](LICENSE)
