# ⚡ Comandos Rápidos - PokéDex BFF

## 🚀 Iniciar Proyecto

```bash
# Instalar dependencias
npm run install:all

# Ejecutar en desarrollo (cliente + BFF)
npm run dev

# Solo cliente
npm run dev:client

# Solo BFF
npm run dev:bff
```

## 🔍 Verificar Estado

```bash
# Verificar BFF
curl http://localhost:3001/health

# Verificar API Pokémon
curl http://localhost:3001/api/pokemon?page=1&limit=5

# Verificar Pokémon específico
curl http://localhost:3001/api/pokemon/25
```

## 🛠️ Desarrollo

```bash
# Compilar BFF
cd bff && npm run build

# Verificar tipos TypeScript
cd bff && npx tsc --noEmit

# Limpiar build
cd bff && rm -rf dist/
```

## 🌐 URLs de Acceso

- **Cliente**: http://localhost:5173
- **BFF**: http://localhost:3001
- **Health**: http://localhost:3001/health
- **API**: http://localhost:3001/api/pokemon

## 📁 Archivos Importantes

- **Transformación de datos**: `bff/src/services/imageService.ts`
- **Tipos**: `bff/src/types/index.ts`
- **Controlador**: `bff/src/controllers/imageController.ts`
- **Rutas**: `bff/src/routes/imageRoutes.ts`
- **Cliente principal**: `client/src/App.tsx`

## 🔄 Flujo de Desarrollo

1. **Modificar** `bff/src/services/imageService.ts`
2. **Reiniciar** BFF (`Ctrl+C` → `npm run dev`)
3. **Verificar** API con `curl`
4. **Probar** en http://localhost:5173
5. **Revisar** DevTools del navegador

## 🚨 Solución de Problemas

```bash
# Puerto ocupado
lsof -i :3001
lsof -i :5173

# Reinstalar dependencias
rm -rf node_modules package-lock.json
npm install

# Limpiar cache
npm cache clean --force
```

## 📊 Monitoreo

```bash
# Ver logs del BFF
# (en la terminal donde corre npm run dev)

# Ver peticiones HTTP
# (DevTools → Network en el navegador)

# Ver errores
# (DevTools → Console en el navegador)
```
