# 📚 Manual de Desarrollo - PokéDex con BFF

## 🎯 Objetivo del Manual

Este manual te guiará paso a paso para:
- ✅ Entender dónde transformar datos en el BFF
- ✅ Verificar que todo esté funcionando correctamente
- ✅ Visualizar el resultado en localhost
- ✅ Solucionar problemas comunes

---

## 🚀 1. Verificación Inicial del Proyecto

### **Paso 1: Verificar que el proyecto esté corriendo**

```bash
# En la terminal, desde la raíz del proyecto
npm run dev
```

**Resultado esperado:**
```
🚀 BFF de Pokémon ejecutándose en http://localhost:3001
⚡ API de Pokémon disponible en http://localhost:3001/api/pokemon
💚 Health check en http://localhost:3001/health
```

### **Paso 2: Verificar URLs de acceso**

- **Cliente (Frontend)**: http://localhost:5173
- **BFF (Backend)**: http://localhost:3001
- **Health Check**: http://localhost:3001/health
- **API Pokémon**: http://localhost:3001/api/pokemon

---

## 🔧 2. Dónde Transformar Datos en el BFF

### **📁 Estructura de Archivos del BFF**

```
bff/
├── src/
│   ├── types/index.ts          # 🎯 TIPOS - Define la estructura de datos
│   ├── services/imageService.ts # 🔄 TRANSFORMACIÓN - Aquí se transforman los datos
│   ├── controllers/             # 🎮 CONTROLADORES - Maneja las peticiones HTTP
│   └── routes/                 # 🛣️ RUTAS - Define los endpoints de la API
```

### **🎯 Archivo Principal de Transformación: `bff/src/services/imageService.ts`**

Este es el archivo **MÁS IMPORTANTE** donde transformas los datos:

```typescript
// LÍNEA 20-25: Aquí se obtienen los datos de la PokeAPI
const response = await axios.get(`${this.baseUrl}/pokemon?limit=${params.limit}&offset=${offset}`);

// LÍNEA 27-30: Aquí se procesan los datos de cada Pokémon
const pokemonResponses = await Promise.all(pokemonPromises);
const pokemons = pokemonResponses.map(res => res.data);

// LÍNEA 32-33: Aquí se transforman los datos
const transformedPokemons = pokemons.map(pokemon => this.transformPokemon(pokemon));
```

### **🔄 Función de Transformación: `transformPokemon()`**

**Ubicación:** Líneas 50-90 en `imageService.ts`

```typescript
private transformPokemon(externalPokemon: ExternalPokemon): TransformedPokemon {
  // 🎨 AQUÍ PUEDES MODIFICAR CÓMO SE TRANSFORMAN LOS DATOS
  
  // Ejemplo: Cambiar cómo se muestra el nombre
  const displayName = externalPokemon.name.charAt(0).toUpperCase() + externalPokemon.name.slice(1);
  
  // Ejemplo: Agregar lógica personalizada para las imágenes
  const imageUrl = externalPokemon.sprites.other['official-artwork']?.front_default || 
                  externalPokemon.sprites.front_default;
  
  // Ejemplo: Modificar las estadísticas
  const stats = externalPokemon.stats.map(stat => ({
    name: this.getStatDisplayName(stat.stat.name),
    value: stat.base_stat,
    maxValue: 255
  }));
  
  return {
    // ... resto de la transformación
  };
}
```

### **🎨 Personalizaciones Comunes que Puedes Hacer:**

#### **1. Cambiar Colores de Tipos**
```typescript
// En la función getTypeColor() - Línea 95
private getTypeColor(type: string): string {
  const typeColors: { [key: string]: string } = {
    'fire': 'bg-red-600',        // Cambiar de bg-red-500 a bg-red-600
    'water': 'bg-blue-600',      // Cambiar de bg-blue-500 a bg-blue-600
    'grass': 'bg-green-600',     // Cambiar de bg-green-500 a bg-green-600
    // Agregar nuevos tipos
    'fairy': 'bg-pink-400',      // Nuevo color para tipo fairy
  };
  return typeColors[type] || 'bg-gray-400';
}
```

#### **2. Modificar Descripciones**
```typescript
// En la función generatePokemonDescription() - Línea 120
private generatePokemonDescription(pokemon: ExternalPokemon): string {
  // Personalizar la descripción
  const typeNames = pokemon.types.map(t => t.type.name).join(' y ');
  const height = (pokemon.height / 10).toFixed(1);
  const weight = (pokemon.weight / 10).toFixed(1);
  
  return `¡${pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)} es un Pokémon increíble! 
          Es de tipo ${typeNames} y tiene una altura de ${height}m. 
          Su peso es de ${weight}kg y su experiencia base es ${pokemon.base_experience} puntos.`;
}
```

#### **3. Agregar Nuevos Campos**
```typescript
// En types/index.ts - Agregar nuevo campo
export interface TransformedPokemon {
  // ... campos existentes
  newField: string; // Nuevo campo personalizado
}

// En imageService.ts - Línea 80
return {
  // ... campos existentes
  newField: `Valor personalizado para ${externalPokemon.name}`,
};
```

---

## ✅ 3. Cómo Verificar que Todo Esté Funcionando

### **🔍 Verificación del BFF**

#### **Test 1: Health Check**
```bash
curl http://localhost:3001/health
```
**Respuesta esperada:**
```json
{
  "status": "OK",
  "timestamp": "2024-01-XX...",
  "service": "Pokemon BFF"
}
```

#### **Test 2: API de Pokémon**
```bash
curl http://localhost:3001/api/pokemon?page=1&limit=5
```
**Respuesta esperada:**
```json
{
  "data": [
    {
      "id": "1",
      "name": "bulbasaur",
      "displayName": "Bulbasaur",
      "imageUrl": "https://...",
      "types": ["grass", "poison"],
      // ... más datos
    }
  ],
  "success": true,
  "pagination": {
    "page": 1,
    "limit": 5,
    "total": 151,
    "totalPages": 31
  }
}
```

#### **Test 3: Pokémon Específico**
```bash
curl http://localhost:3001/api/pokemon/25
```
**Respuesta esperada:**
```json
{
  "data": {
    "id": "25",
    "name": "pikachu",
    "displayName": "Pikachu",
    "types": ["electric"],
    // ... datos completos de Pikachu
  },
  "success": true
}
```

### **🔍 Verificación del Cliente**

#### **Test 1: Página Principal**
- Abrir http://localhost:5173
- Deberías ver el header "PokéDex" con un ícono de rayo
- Deberían cargarse 20 tarjetas de Pokémon

#### **Test 2: Funcionalidad de Tarjetas**
- Hacer clic en cualquier tarjeta de Pokémon
- Debería abrirse un modal con información detallada
- Verificar que las estadísticas se muestren con barras de progreso

#### **Test 3: Paginación**
- Hacer clic en "Siguiente" en la paginación
- Deberían cargarse nuevos Pokémon
- El número de página debería cambiar

---

## 🌐 4. Visualización en Localhost

### **📱 Acceso a la Aplicación**

1. **Abrir navegador** (Chrome, Firefox, Safari, Edge)
2. **Ir a**: http://localhost:5173
3. **Verificar que cargue** la PokéDex

### **🎨 Elementos Visuales a Verificar**

#### **Header:**
- ✅ Logo de rayo azul
- ✅ Título "PokéDex"
- ✅ Contador de Pokémon disponibles

#### **Grid de Pokémon:**
- ✅ 20 tarjetas de Pokémon (primera página)
- ✅ Imágenes cargando correctamente
- ✅ Tipos con colores distintivos
- ✅ Números de Pokémon (#1, #2, etc.)

#### **Tarjetas Individuales:**
- ✅ Imagen del Pokémon
- ✅ Nombre y número
- ✅ Tipos con colores
- ✅ Experiencia base
- ✅ Altura y peso
- ✅ Habilidades (máximo 2)

#### **Modal de Detalle:**
- ✅ Imagen principal
- ✅ Versión Shiny (si está disponible)
- ✅ Información completa del Pokémon
- ✅ Estadísticas con barras de progreso
- ✅ Botón de descarga

### **🔧 Herramientas de Desarrollo**

#### **DevTools del Navegador:**
1. **F12** para abrir DevTools
2. **Console** para ver logs y errores
3. **Network** para ver peticiones HTTP
4. **Elements** para inspeccionar HTML/CSS

#### **Verificar Peticiones API:**
1. Abrir DevTools → Network
2. Recargar la página
3. Buscar peticiones a `/api/pokemon`
4. Verificar que retornen datos correctos

---

## 🚨 5. Solución de Problemas Comunes

### **❌ Error: "Cannot connect to BFF"**

**Síntomas:**
- Cliente no carga Pokémon
- Error en consola del navegador
- Peticiones fallan

**Solución:**
```bash
# 1. Verificar que el BFF esté corriendo
lsof -i :3001

# 2. Reiniciar el BFF
cd bff
npm run dev

# 3. Verificar logs del BFF
# Deberías ver: "🚀 BFF de Pokémon ejecutándose en http://localhost:3001"
```

### **❌ Error: "PokeAPI rate limit"**

**Síntomas:**
- BFF retorna errores 429
- Cliente muestra errores de carga

**Solución:**
```typescript
// En bff/src/services/imageService.ts - Línea 20
// Agregar delay entre peticiones
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// En la función getPokemons
for (const pokemon of response.data.results) {
  const pokemonData = await axios.get(pokemon.url);
  pokemons.push(pokemonData.data);
  await delay(100); // Esperar 100ms entre peticiones
}
```

### **❌ Error: "Images not loading"**

**Síntomas:**
- Tarjetas sin imágenes
- Imágenes rotas

**Solución:**
```typescript
// En bff/src/services/imageService.ts - Línea 60
// Verificar que las URLs de imagen sean válidas
const imageUrl = externalPokemon.sprites.other['official-artwork']?.front_default || 
                externalPokemon.sprites.front_default ||
                'https://via.placeholder.com/200x200?text=No+Image'; // Fallback
```

### **❌ Error: "TypeScript compilation errors"**

**Síntomas:**
- Errores de compilación en terminal
- BFF no inicia

**Solución:**
```bash
# 1. Verificar tipos
cd bff
npx tsc --noEmit

# 2. Reinstalar dependencias
rm -rf node_modules package-lock.json
npm install

# 3. Limpiar build
rm -rf dist/
npm run build
```

---

## 🎯 6. Flujo de Desarrollo Recomendado

### **🔄 Ciclo de Desarrollo:**

1. **Modificar BFF** → `bff/src/services/imageService.ts`
2. **Reiniciar BFF** → `Ctrl+C` y `npm run dev`
3. **Verificar API** → `curl http://localhost:3001/api/pokemon`
4. **Probar Cliente** → http://localhost:5173
5. **Revisar DevTools** → Console y Network
6. **Iterar** → Volver al paso 1

### **📝 Checklist de Verificación:**

- [ ] BFF inicia sin errores
- [ ] Health check responde correctamente
- [ ] API retorna datos de Pokémon
- [ ] Cliente carga en localhost:5173
- [ ] Tarjetas de Pokémon se muestran
- [ ] Modal de detalle funciona
- [ ] Paginación funciona
- [ ] No hay errores en consola

---

## 🎉 ¡Listo para Desarrollar!

Con este manual tienes todo lo necesario para:
- ✅ **Transformar datos** en el lugar correcto
- ✅ **Verificar** que todo funcione
- ✅ **Visualizar** el resultado en localhost
- ✅ **Solucionar** problemas comunes

**¡Disfruta creando tu PokéDex personalizada!** 🎮⚡

---

## 📞 Soporte Adicional

Si encuentras problemas no cubiertos en este manual:
1. Revisar logs del BFF en la terminal
2. Verificar DevTools del navegador
3. Comprobar que todas las dependencias estén instaladas
4. Verificar que los puertos 3001 y 5173 estén libres
