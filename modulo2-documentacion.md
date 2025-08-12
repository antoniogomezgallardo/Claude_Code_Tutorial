# 🔍 Módulo 2: Herramientas de navegación y búsqueda de código

## 2.1 Introducción a la búsqueda en Claude Code

En proyectos reales, la capacidad de localizar archivos y código específico rápidamente es fundamental. Claude Code proporciona herramientas potentes especializadas para diferentes tipos de búsqueda:

- **Glob**: Búsqueda de archivos por patrones y nombres
- **Grep**: Búsqueda de contenido dentro de archivos
- **LS**: Exploración de estructura de directorios

Estas herramientas trabajan de manera complementaria para proporcionar capacidades de navegación completas en cualquier proyecto.

## 2.2 Herramienta Glob - Búsqueda de archivos

### ¿Qué hace Glob?
Glob es una herramienta de búsqueda de archivos que utiliza patrones tipo wildcard para localizar archivos específicos. Características principales:

- **Rápida**: Optimizada para búsquedas en cualquier tamaño de codebase
- **Ordenada**: Los resultados se ordenan por fecha de modificación
- **Recursiva**: Puede buscar en subdirectorios usando `**`
- **Flexible**: Soporta múltiples patrones y extensiones

### Sintaxis básica:
```
Glob tool
- pattern: El patrón de búsqueda (obligatorio)
- path: Directorio donde buscar (opcional, usa directorio actual por defecto)
```

### Patrones fundamentales:

| Patrón | Descripción | Ejemplo de uso |
|--------|-------------|----------------|
| `*.js` | Archivos con extensión específica | Todos los JS en directorio actual |
| `**/*.js` | Búsqueda recursiva | Todos los JS en cualquier subdirectorio |
| `src/**/*.{js,ts}` | Múltiples extensiones | JS y TS en carpeta src |
| `*test*` | Archivos que contienen texto | Archivos con "test" en el nombre |
| `examples/**/app.*` | Combinación compleja | Archivos "app" con cualquier extensión |

### Ejemplos prácticos:

**Buscar archivos JavaScript:**
```
Glob "**/*.js"
```
Resultado: Lista todos los archivos .js recursivamente

**Buscar archivos Python:**
```
Glob "**/*.py"
```
Resultado: Lista todos los archivos .py recursivamente

**Buscar en directorio específico:**
```
Glob "ejemplos/**/*"
```
Resultado: Lista todos los archivos en la carpeta ejemplos y subcarpetas

**Buscar múltiples extensiones:**
```
Glob "**/*.{js,ts,jsx,tsx}"
```
Resultado: Archivos JavaScript y TypeScript

## 2.3 Herramienta Grep - Búsqueda de contenido

### ¿Qué hace Grep?
Grep es una poderosa herramienta de búsqueda de texto construida sobre ripgrep. Permite encontrar contenido específico dentro de archivos con múltiples opciones de configuración.

### Sintaxis completa:
```
Grep tool
- pattern: Expresión regular a buscar (obligatorio)
- output_mode: Tipo de salida (files_with_matches, content, count)
- glob: Filtrar archivos por patrón (ej: "*.js")
- type: Filtrar por tipo de archivo (ej: "js", "py")
- -i: Búsqueda sin distinguir mayúsculas/minúsculas
- -n: Mostrar números de línea
- -A/-B/-C: Líneas de contexto después/antes/ambos
- multiline: Permitir patrones que cruzan líneas
```

### Modos de salida:

1. **files_with_matches** (por defecto)
   - Solo muestra rutas de archivos que contienen el patrón
   - Útil para identificar archivos relevantes

2. **content**
   - Muestra las líneas que coinciden con el patrón
   - Soporta números de línea con `-n`
   - Permite contexto con `-A`, `-B`, `-C`

3. **count**
   - Muestra cantidad de coincidencias por archivo
   - Resume estadísticas totales

### Ejemplos prácticos:

**Buscar funciones JavaScript:**
```
Grep "function"
output_mode: files_with_matches
```
Resultado: Archivos que contienen la palabra "function"

**Ver contenido con números de línea:**
```
Grep "function"
output_mode: content
-n: true
```
Resultado: Líneas exactas con "function" y sus números

**Buscar solo en archivos JavaScript:**
```
Grep "const|function"
glob: "**/*.js"
output_mode: content
-n: true
```
Resultado: Líneas con "const" o "function" solo en archivos JS

**Contar ocurrencias:**
```
Grep "const"
glob: "**/*.js"
output_mode: count
```
Resultado: Número de veces que aparece "const" en archivos JS

**Búsqueda insensible a mayúsculas:**
```
Grep "ERROR"
-i: true
output_mode: content
```
Resultado: Encuentra "error", "Error", "ERROR", etc.

## 2.4 ⚠️ Diferencia clave: Glob vs Grep

### 🚫 **Lo que Glob NO puede hacer:**
- **Buscar contenido dentro de archivos** - Solo busca por nombres/rutas
- Encontrar texto como "function", "import", "error" dentro de archivos
- Usar expresiones regulares para contenido

### ✅ **Lo que Glob SÍ puede hacer:**
- **Buscar archivos por nombre/patrón** - `**/*.js`, `*test*`, `src/**/*`
- Localizar archivos por extensión o ubicación
- Usar wildcards para nombres de archivo

### 🎯 **Ejemplos que aclaran la diferencia:**

**Buscar archivos que CONTENGAN "function":**
```
❌ Glob "**/*function*"  # Solo archivos con "function" en el NOMBRE
✅ Grep "function"       # Archivos que CONTIENEN la palabra "function"
```

**Buscar archivos JavaScript:**
```
✅ Glob "**/*.js"        # Encuentra archivos .js por extensión
❌ Grep "\.js"           # Buscaría ".js" como TEXTO dentro de archivos
```

### 🤝 **Combinación poderosa:**
```
Grep "function"          # Encontrar contenido
glob: "**/*.js"          # Solo en archivos JavaScript
```

## 2.5 Patrones de expresiones regulares útiles

### Patrones básicos:
- `function\s+\w+` - Declaraciones de función
- `import\s+.*from` - Statements de import
- `class\s+\w+` - Declaraciones de clase
- `const\s+\w+\s*=` - Declaraciones de constantes
- `\.log\(` - Llamadas a console.log

### Patrones avanzados:
- `function\s+(\w+)` - Capturar nombres de función
- `import\s+{[^}]+}` - Imports con destructuring
- `\/\*[\s\S]*?\*\/` - Comentarios de bloque
- `^\s*\/\/.*$` - Comentarios de línea

## 2.6 Casos de uso profesionales

### 1. Análisis de dependencias
**Encontrar todas las importaciones:**
```
Grep "require|import"
output_mode: content
-n: true
```

**Localizar dependencias específicas:**
```
Grep "express|react|vue"
glob: "**/*.{js,ts}"
output_mode: files_with_matches
```

### 2. Refactoring y mantenimiento
**Encontrar funciones específicas:**
```
Grep "function calculateTotal"
output_mode: content
-B: 2
-A: 5
```

**Localizar archivos de test:**
```
Glob "**/*test*"
```

### 3. Debugging
**Buscar logs de error:**
```
Grep "console\.(error|warn|log)"
output_mode: content
-n: true
```

**Encontrar TODOs:**
```
Grep "TODO|FIXME|HACK"
output_mode: content
-n: true
```

### 4. Auditoría de código
**Buscar código potencialmente inseguro:**
```
Grep "eval\(|innerHTML|document\.write"
output_mode: content
-n: true
```

## 2.7 Combinando herramientas eficientemente

### Flujo de trabajo típico:
1. **Glob** para identificar archivos relevantes
2. **Grep** para encontrar contenido específico
3. **Read** para examinar contexto completo
4. **Edit** para hacer cambios necesarios

### Estrategias de búsqueda:

**Búsqueda amplia a específica:**
```
1. Glob "**/*.js" (identificar archivos)
2. Grep "myFunction" glob:"**/*.js" (encontrar uso)
3. Read archivo específico (examinar contexto)
```

**Búsqueda por características:**
```
1. Grep "class\s+\w+" (encontrar clases)
2. Grep "extends\s+\w+" (encontrar herencia)
3. Glob "**/*component*" (archivos de componentes)
```

## 2.8 Mejores prácticas del Módulo 2

### ✅ Hacer:
- Usar patrones específicos para búsquedas más rápidas
- Combinar `glob` con `Grep` para filtrar tipos de archivo
- Usar `-n` en `content` mode para referencias precisas
- Empezar con `files_with_matches` antes de ver contenido
- Usar expresiones regulares para patrones complejos

### ❌ Evitar:
- Patrones demasiado amplios que devuelvan miles de resultados
- Buscar en archivos binarios o directorios `.git`
- Olvidar escapar caracteres especiales en regex
- No usar el modo de salida apropiado para la tarea
- Hacer búsquedas sin considerar el contexto del proyecto

### 🔧 Optimizaciones:
- Usar `type` parameter en lugar de `glob` para tipos estándar
- Limitar resultados con `head_limit` si hay muchos matches
- Usar `multiline` solo cuando sea necesario (impacta rendimiento)
- Prefiltrar con `path` parameter si conoces la ubicación

## 2.9 Ejercicios completados

✅ **Ejercicio 1**: Búsqueda básica de archivos
- Localizar archivos JavaScript con `Glob "**/*.js"`
- Encontrar archivos Python con `Glob "**/*.py"`
- Explorar estructura con `Glob "ejemplos/**/*"`

✅ **Ejercicio 2**: Búsqueda de contenido
- Encontrar funciones con `Grep "function"`
- Ver contenido con números de línea usando `-n`
- Combinar patrones con `Grep "const|function"`

✅ **Ejercicio 3**: Filtros avanzados
- Buscar solo en archivos JS con parámetro `glob`
- Contar ocurrencias con `output_mode: count`
- Analizar imports con `Grep "require|import"`

✅ **Ejercicio 4**: Casos prácticos
- Crear estructura de archivos de ejemplo
- Practicar patrones de wildcards
- Combinar herramientas para flujos completos

## 2.10 Conceptos clave aprendidos

- **Complementariedad**: Glob y Grep resuelven problemas diferentes pero complementarios
- **Eficiencia**: Usar la herramienta correcta para cada tipo de búsqueda
- **Patrones**: Los wildcards y regex son fundamentales para búsquedas efectivas
- **Modos de salida**: Elegir el modo correcto optimiza el flujo de trabajo
- **Filtros**: Combinar múltiples criterios mejora la precisión
- **Contexto**: Las herramientas de búsqueda preparan para edición y análisis

## 2.11 Preparación para el siguiente módulo

Has dominado las herramientas de navegación y búsqueda. En el **Módulo 3** aprenderás:
- Técnicas avanzadas de edición de archivos
- MultiEdit para cambios complejos
- Mejores prácticas para modificación de código
- Flujos de trabajo de refactoring

## 📊 Estadísticas del módulo

- **Herramientas dominadas**: 2 (Glob, Grep)
- **Patrones aprendidos**: 15+ wildcards y regex
- **Casos de uso**: 10+ escenarios profesionales
- **Archivos de práctica**: 4 ejemplos creados
- **Comandos ejecutados**: 15+ búsquedas prácticas

## 📝 Notas adicionales

- **Rendimiento**: Estas herramientas están optimizadas para codebases grandes
- **Integración**: Se combinan naturalmente con herramientas de edición
- **Escalabilidad**: Los patrones aprendidos funcionan en proyectos de cualquier tamaño
- **Profesionalización**: Dominar estas herramientas mejora significativamente la productividad
- **Casos edge**: Considerar archivos binarios, permisos y caracteres especiales