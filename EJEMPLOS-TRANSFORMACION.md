# 🔄 Ejemplos Prácticos de Transformación - BFF

## 🎯 Archivo Principal a Modificar

**Ubicación:** `bff/src/services/imageService.ts`

---

## 📝 Ejemplo 1: Cambiar Colores de Tipos de Pokémon

### **Antes (Línea ~95):**
```typescript
private getTypeColor(type: string): string {
  const typeColors: { [key: string]: string } = {
    'normal': 'bg-gray-400',
    'fire': 'bg-red-500',
    'water': 'bg-blue-500',
    'electric': 'bg-yellow-400',
    'grass': 'bg-green-500',
    // ... resto de tipos
  };
  return typeColors[type] || 'bg-gray-400';
}
```

### **Después (Personalizado):**
```typescript
private getTypeColor(type: string): string {
  const typeColors: { [key: string]: string } = {
    'normal': 'bg-gray-600',
    'fire': 'bg-black-600 hover:bg-black-700',
    'water': 'bg-blue-600 hover:bg-blue-700',
    'electric': 'bg-yellow-500 hover:bg-yellow-600',
    'grass': 'bg-green-600 hover:bg-green-700',
    'ice': 'bg-cyan-400 hover:bg-cyan-500',
    'fighting': 'bg-red-800 hover:bg-red-900',
    'poison': 'bg-purple-600 hover:bg-purple-700',
    'ground': 'bg-amber-600 hover:bg-amber-700',
    'flying': 'bg-indigo-500 hover:bg-indigo-600',
    'psychic': 'bg-pink-600 hover:bg-pink-700',
    'bug': 'bg-lime-500 hover:bg-lime-600',
    'rock': 'bg-amber-800 hover:bg-amber-900',
    'ghost': 'bg-purple-800 hover:bg-purple-900',
    'dragon': 'bg-indigo-800 hover:bg-indigo-900',
    'dark': 'bg-gray-800 hover:bg-gray-900',
    'steel': 'bg-slate-500 hover:bg-slate-600',
    'fairy': 'bg-pink-400 hover:bg-pink-500'
  };
  return typeColors[type] || 'bg-gray-400';
}
```

---

## 📝 Ejemplo 2: Personalizar Descripciones de Pokémon

### **Antes (Línea ~120):**
```typescript
private generatePokemonDescription(pokemon: ExternalPokemon): string {
  const typeNames = pokemon.types.map(t => t.type.name).join(' y ');
  const height = (pokemon.height / 10).toFixed(1);
  const weight = (pokemon.weight / 10).toFixed(1);
  
  return `${pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)} es un Pokémon de tipo ${typeNames}. 
          Tiene una altura de ${height}m y pesa ${weight}kg. 
          Su experiencia base es de ${pokemon.base_experience} puntos.`;
}
```

### **Después (Personalizado):**
```typescript
private generatePokemonDescription(pokemon: ExternalPokemon): string {
  const typeNames = pokemon.types.map(t => t.type.name).join(' y ');
  const height = (pokemon.height / 10).toFixed(1);
  const weight = (pokemon.weight / 10).toFixed(1);
  
  // Agregar emojis y personalización
  const getTypeEmoji = (type: string) => {
    const emojis: { [key: string]: string } = {
      'fire': '🔥', 'water': '💧', 'grass': '🌱', 'electric': '⚡',
      'ice': '❄️', 'fighting': '👊', 'poison': '☠️', 'ground': '🌍',
      'flying': '🦅', 'psychic': '🔮', 'bug': '🐛', 'rock': '🪨',
      'ghost': '👻', 'dragon': '🐉', 'dark': '🌑', 'steel': '⚙️',
      'fairy': '🧚', 'normal': '⚪'
    };
    return emojis[type] || '⚪';
  };
  
  const typeEmojis = pokemon.types.map(t => getTypeEmoji(t.type.name)).join(' ');
  
  return `¡${pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)} es un Pokémon increíble! ${typeEmojis}
          
          Es de tipo ${typeNames} y tiene una altura de ${height}m. 
          Su peso es de ${weight}kg y su experiencia base es ${pokemon.base_experience} puntos.
          
          ¡Un compañero perfecto para tu aventura Pokémon! 🎮⚡`;
}
```

---

## 📝 Ejemplo 3: Agregar Nuevos Campos Personalizados

### **Paso 1: Modificar Types (bff/src/types/index.ts)**
```typescript
export interface TransformedPokemon {
  id: string;
  name: string;
  displayName: string;
  imageUrl: string;
  shinyImageUrl: string;
  types: string[];
  height: number;
  weight: number;
  baseExperience: number;
  abilities: {
    name: string;
    isHidden: boolean;
  }[];
  stats: {
    name: string;
    value: number;
    maxValue: number;
  }[];
  description: string;
  
  // 🆕 NUEVOS CAMPOS PERSONALIZADOS
  rarity: string;
  evolutionStage: string;
  catchDifficulty: string;
  powerLevel: string;
}
```

### **Paso 2: Modificar Service (bff/src/services/imageService.ts)**
```typescript
private transformPokemon(externalPokemon: ExternalPokemon): TransformedPokemon {
  // ... código existente ...
  
  // 🆕 LÓGICA PARA NUEVOS CAMPOS
  const rarity = this.calculateRarity(externalPokemon);
  const evolutionStage = this.getEvolutionStage(externalPokemon);
  const catchDifficulty = this.getCatchDifficulty(externalPokemon);
  const powerLevel = this.getPowerLevel(externalPokemon);
  
  return {
    // ... campos existentes ...
    rarity,
    evolutionStage,
    catchDifficulty,
    powerLevel
  };
}

// 🆕 NUEVAS FUNCIONES AUXILIARES
private calculateRarity(pokemon: ExternalPokemon): string {
  const totalStats = pokemon.stats.reduce((sum, stat) => sum + stat.base_stat, 0);
  if (totalStats > 500) return 'Legendario';
  if (totalStats > 450) return 'Muy Raro';
  if (totalStats > 400) return 'Raro';
  if (totalStats > 350) return 'Común';
  return 'Básico';
}

private getEvolutionStage(pokemon: ExternalPokemon): string {
  // Lógica basada en el ID del Pokémon
  if (pokemon.id <= 9) return 'Primera Evolución';
  if (pokemon.id <= 18) return 'Segunda Evolución';
  if (pokemon.id <= 26) return 'Tercera Evolución';
  if (pokemon.id <= 151) return 'Evolución Final';
  return 'Forma Especial';
}

private getCatchDifficulty(pokemon: ExternalPokemon): string {
  const baseExp = pokemon.base_experience;
  if (baseExp > 200) return 'Muy Difícil';
  if (baseExp > 150) return 'Difícil';
  if (baseExp > 100) return 'Moderado';
  if (baseExp > 50) return 'Fácil';
  return 'Muy Fácil';
}

private getPowerLevel(pokemon: ExternalPokemon): string {
  const attack = pokemon.stats.find(s => s.stat.name === 'attack')?.base_stat || 0;
  const defense = pokemon.stats.find(s => s.stat.name === 'defense')?.base_stat || 0;
  const speed = pokemon.stats.find(s => s.stat.name === 'speed')?.base_stat || 0;
  
  const powerScore = attack + defense + speed;
  
  if (powerScore > 200) return 'Súper Poderoso';
  if (powerScore > 150) return 'Muy Poderoso';
  if (powerScore > 100) return 'Poderoso';
  if (powerScore > 50) return 'Moderado';
  return 'Básico';
}
```

---

## 📝 Ejemplo 4: Modificar Estadísticas y Barras de Progreso

### **Antes:**
```typescript
const stats = externalPokemon.stats.map(stat => ({
  name: this.getStatDisplayName(stat.stat.name),
  value: stat.base_stat,
  maxValue: 255 // Valor máximo típico en Pokémon
}));
```

### **Después (Personalizado):**
```typescript
const stats = externalPokemon.stats.map(stat => {
  const statName = this.getStatDisplayName(stat.stat.name);
  const value = stat.base_stat;
  
  // 🆕 LÓGICA PERSONALIZADA PARA ESTADÍSTICAS
  let maxValue = 255;
  let colorClass = 'bg-primary-600';
  
  // Colores personalizados por estadística
  if (stat.stat.name === 'hp') {
    colorClass = 'bg-green-500';
    maxValue = 255;
  } else if (stat.stat.name === 'attack') {
    colorClass = 'bg-red-500';
    maxValue = 200;
  } else if (stat.stat.name === 'defense') {
    colorClass = 'bg-blue-500';
    maxValue = 200;
  } else if (stat.stat.name === 'special-attack') {
    colorClass = 'bg-purple-500';
    maxValue = 200;
  } else if (stat.stat.name === 'special-defense') {
    colorClass = 'bg-indigo-500';
    maxValue = 200;
  } else if (stat.stat.name === 'speed') {
    colorClass = 'bg-yellow-500';
    maxValue = 200;
  }
  
  // 🆕 CALIFICACIÓN DE ESTADÍSTICA
  let rating = '';
  const percentage = (value / maxValue) * 100;
  
  if (percentage >= 90) rating = 'S+';
  else if (percentage >= 80) rating = 'S';
  else if (percentage >= 70) rating = 'A';
  else if (percentage >= 60) rating = 'B';
  else if (percentage >= 50) rating = 'C';
  else if (percentage >= 40) rating = 'D';
  else rating = 'E';
  
  return {
    name: statName,
    value,
    maxValue,
    colorClass,
    rating,
    percentage
  };
});
```

---

## 📝 Ejemplo 5: Personalizar Imágenes y Sprites

### **Antes:**
```typescript
const imageUrl = externalPokemon.sprites.other['official-artwork']?.front_default || 
                externalPokemon.sprites.other.dream_world?.front_default ||
                externalPokemon.sprites.front_default;
```

### **Después (Personalizado):**
```typescript
// 🆕 LÓGICA PERSONALIZADA PARA IMÁGENES
const getBestImageUrl = (pokemon: ExternalPokemon) => {
  // Prioridad 1: Imagen oficial de arte
  if (pokemon.sprites.other['official-artwork']?.front_default) {
    return {
      url: pokemon.sprites.other['official-artwork'].front_default,
      quality: 'Oficial',
      source: 'official-artwork'
    };
  }
  
  // Prioridad 2: Imagen del mundo de los sueños
  if (pokemon.sprites.other.dream_world?.front_default) {
    return {
      url: pokemon.sprites.other.dream_world.front_default,
      quality: 'Alta',
      source: 'dream-world'
    };
  }
  
  // Prioridad 3: Sprite por defecto
  if (pokemon.sprites.front_default) {
    return {
      url: pokemon.sprites.front_default,
      quality: 'Estándar',
      source: 'default-sprite'
    };
  }
  
  // 🆕 IMAGEN DE FALLBACK PERSONALIZADA
  return {
    url: `https://via.placeholder.com/200x200/cccccc/666666?text=${pokemon.name.toUpperCase()}`,
    quality: 'Fallback',
    source: 'placeholder'
  };
};

const imageInfo = getBestImageUrl(externalPokemon);
const imageUrl = imageInfo.url;
const imageQuality = imageInfo.quality;
const imageSource = imageInfo.source;
```

---

## 🎯 Cómo Aplicar Estos Cambios

### **Paso 1: Hacer los cambios en el código**
1. Abrir `bff/src/services/imageService.ts`
2. Localizar la función `transformPokemon()`
3. Aplicar las modificaciones deseadas

### **Paso 2: Reiniciar el BFF**
```bash
# En la terminal del BFF
Ctrl + C
npm run dev
```

### **Paso 3: Verificar los cambios**
```bash
# Testear la API
curl http://localhost:3001/api/pokemon/25
```

### **Paso 4: Ver en el cliente**
- Abrir http://localhost:5173
- Verificar que los cambios se reflejen en la UI

---

## 🚀 Ideas para Experimentar

- 🎨 **Colores personalizados** para tipos de Pokémon
- 📊 **Estadísticas visuales** con diferentes estilos
- 🌟 **Sistema de rareza** personalizado
- 🎮 **Dificultad de captura** basada en estadísticas
- 🏆 **Ranking de poder** entre Pokémon
- 🎭 **Temas visuales** (modo oscuro, colores pastel, etc.)
- 📱 **Responsive design** mejorado
- 🔍 **Filtros y búsqueda** avanzada

¡Diviértete personalizando tu PokéDex! 🎉⚡
