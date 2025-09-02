# PokéDex con BFF

Este proyecto implementa un cliente web para mostrar información de Pokémon utilizando un BFF (Backend for Frontend) que orquesta la transformación de datos desde la [PokeAPI](https://pokeapi.co/).

## 🎯 Características del Proyecto

- **Cliente React** con TypeScript y diseño moderno
- **BFF con Express** que transforma datos de la PokeAPI
- **Información completa de Pokémon**: tipos, habilidades, estadísticas, sprites
- **Interfaz responsive** con Tailwind CSS
- **Paginación** para navegar por los 151 Pokémon de la primera generación
- **Modal detallado** con información completa de cada Pokémon
- **Versiones Shiny** de los Pokémon cuando estén disponibles

## 🏗️ Estructura del Proyecto

```
├── client/          # Aplicación React con TypeScript + Vite
├── bff/            # Backend for Frontend con Express + TypeScript
├── package.json    # Scripts principales del proyecto
├── README.md       # Este archivo
└── .gitignore      # Archivos a ignorar
```

## 🚀 Tecnologías Utilizadas

### Cliente (Frontend)
- React 18 con TypeScript
- Vite para desarrollo rápido
- Tailwind CSS para estilos modernos
- Axios para peticiones HTTP
- Lucide React para iconos

### BFF (Backend for Frontend)
- Node.js con Express
- TypeScript para tipado estático
- Axios para peticiones a la PokeAPI
- CORS habilitado para desarrollo
- Logging con Morgan
- Seguridad con Helmet

## 📡 API del BFF

### Endpoints

- `GET /api/pokemon` - Lista paginada de Pokémon transformados
- `GET /api/pokemon/:id` - Pokémon específico por ID
- `GET /health` - Health check del servicio

### Transformación de Datos

El BFF transforma los datos de la PokeAPI agregando:
- **Nombres en español** y capitalizados
- **Colores por tipo** de Pokémon
- **Estadísticas visuales** con barras de progreso
- **Descripciones generadas** automáticamente
- **Información de habilidades** ocultas y normales
- **Conversiones de unidades** (altura en metros, peso en kg)

## 🎨 Características de la UI

- **Grid responsive** de tarjetas de Pokémon
- **Colores por tipo** (fuego = rojo, agua = azul, etc.)
- **Modal detallado** con información completa
- **Paginación inteligente** con navegación suave
- **Carga lazy** de imágenes
- **Indicadores visuales** para habilidades ocultas
- **Barras de estadísticas** con animaciones
- **Versiones Shiny** destacadas

## 🛠️ Instalación

1. **Instalar dependencias del proyecto principal:**
   ```bash
   npm install
   ```

2. **Instalar dependencias de todos los subproyectos:**
   ```bash
   npm run install:all
   ```

## 🚀 Desarrollo

Para ejecutar tanto el cliente como el BFF en modo desarrollo:

```bash
npm run dev
```

Esto iniciará:
- **Cliente**: http://localhost:5173
- **BFF**: http://localhost:3001

## 📋 Scripts Disponibles

- `npm run dev` - Ejecuta cliente y BFF en modo desarrollo
- `npm run dev:client` - Solo ejecuta el cliente
- `npm run dev:bff` - Solo ejecuta el BFF
- `npm run build` - Construye ambos proyectos para producción
- `npm run install:all` - Instala dependencias de todos los subproyectos

## 🌟 Funcionalidades Destacadas

- ✅ **151 Pokémon** de la primera generación
- ✅ **Información completa** de cada Pokémon
- ✅ **Tipos con colores** distintivos
- ✅ **Estadísticas base** con barras visuales
- ✅ **Habilidades ocultas** destacadas
- ✅ **Versiones Shiny** cuando estén disponibles
- ✅ **Paginación eficiente** para navegación
- ✅ **Modal detallado** con toda la información
- ✅ **Diseño responsive** para todos los dispositivos
- ✅ **Carga optimizada** de imágenes

## 🔗 APIs Utilizadas

- **[PokeAPI](https://pokeapi.co/)** - API principal de Pokémon
- **BFF personalizado** - Transformación y orquestación de datos

## 📱 Compatibilidad

- ✅ Navegadores modernos (Chrome, Firefox, Safari, Edge)
- ✅ Dispositivos móviles y tablets
- ✅ Diseño responsive para todas las resoluciones

¡Disfruta explorando el mundo Pokémon con esta PokéDex interactiva! 🎮⚡
