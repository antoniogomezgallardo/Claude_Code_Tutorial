# 🚀 Módulo 1: Configuración inicial y conceptos básicos de Claude Code

## 1.1 ¿Qué es Claude Code?

Claude Code es la herramienta CLI oficial de Anthropic que te permite interactuar con Claude directamente desde la terminal para tareas de desarrollo. Te ayuda con:
- Edición y manipulación de archivos
- Navegación en proyectos
- Control de versiones
- Automatización de tareas

## 1.2 Conceptos fundamentales

### Working Directory (Directorio de trabajo)
Siempre trabajas en un directorio específico. Claude Code entiende tu contexto local:

**Comando**: `pwd` - Muestra el directorio actual de trabajo

### Herramientas disponibles
Tienes acceso a estas herramientas principales:

1. **Read** - Leer archivos
   - Permite acceder al contenido de cualquier archivo
   - Muestra números de línea para referencia
   - Útil para entender el código existente

2. **Write** - Crear archivos  
   - Crea nuevos archivos desde cero
   - Requiere path absoluto
   - Sobrescribe archivos existentes

3. **Edit/MultiEdit** - Modificar archivos
   - Edit: Hace cambios puntuales en archivos existentes
   - MultiEdit: Permite múltiples ediciones en un solo comando
   - Requiere haber leído el archivo primero

4. **Bash** - Ejecutar comandos
   - Ejecuta comandos del sistema
   - Mantiene sesión persistente
   - Útil para tareas de automatización

5. **LS** - Listar directorios
   - Explora estructura de directorios
   - Requiere paths absolutos
   - Identifica archivos disponibles

6. **Glob** - Buscar archivos por patrones
   - Encuentra archivos usando patrones (*.js, **/*.py)
   - Rápido para localizar archivos específicos
   - Ordena por fecha de modificación

7. **Grep** - Buscar contenido en archivos
   - Busca texto dentro de archivos
   - Soporta expresiones regulares
   - Múltiples modos de salida (content, files_with_matches, count)

## 1.3 Práctica básica

### Explorar tu workspace:
```
LS tool - Para ver contenido de directorios
```
**Propósito**: Entender la estructura del proyecto actual

### Leer un archivo:
```
Read tool - Para acceder al contenido de archivos
```
**Propósito**: Examinar código existente o documentación

**Formato de salida**: Líneas numeradas para fácil referencia
```
1→ Línea de contenido
2→ Segunda línea
```

### Crear archivos:
```
Write tool - Para generar nuevos archivos
```
**Requisitos**:
- Path absoluto obligatorio
- Contenido completo del archivo

### Editar archivos:
```
Edit tool - Para modificaciones puntuales
```
**Proceso**:
1. Leer el archivo primero con Read
2. Identificar texto exacto a cambiar (old_string)
3. Proporcionar reemplazo (new_string)

## 1.4 Flujo de trabajo típico

1. **Explorar**: Usar LS para ver la estructura del proyecto
2. **Leer**: Usar Read para entender archivos existentes  
3. **Crear/Modificar**: Usar Write/Edit según necesidad
4. **Verificar**: Usar Read o LS para confirmar cambios

## 1.5 Mejores prácticas del Módulo 1

### ✅ Hacer:
- Siempre usar paths absolutos
- Leer archivos antes de editarlos
- Verificar cambios después de editar
- Usar LS para explorar antes de crear archivos

### ❌ Evitar:
- Paths relativos
- Editar sin leer primero
- Asumir estructura de directorios
- Crear archivos sin verificar ubicación

## 1.6 Comandos practicados en este módulo

| Herramienta | Propósito | Ejemplo de uso |
|-------------|-----------|----------------|
| `pwd` (Bash) | Ver directorio actual | Orientación en el proyecto |
| `LS` | Explorar directorios | Entender estructura |
| `Read` | Leer archivos | Examinar código existente |
| `Write` | Crear archivos | Generar nuevos archivos |
| `Edit` | Modificar archivos | Cambios puntuales |

## 1.7 Ejercicios completados

✅ **Ejercicio 1**: Exploración del workspace
- Identificar directorio de trabajo actual
- Listar archivos existentes en el proyecto

✅ **Ejercicio 2**: Lectura de archivos
- Leer y entender el contenido del README.md
- Interpretar formato de salida con números de línea

✅ **Ejercicio 3**: Creación de archivos
- Crear archivo de notas personal (modulo1-notas.md)
- Aplicar formato markdown apropiado

✅ **Ejercicio 4**: Edición de archivos
- Modificar checklist en archivo de notas
- Cambiar estados de [ ] a [x]

## 1.8 Conceptos clave aprendidos

- **Working Directory**: Claude Code siempre trabaja en contexto de un directorio específico
- **Herramientas principales**: Cada herramienta tiene un propósito específico y requisitos únicos
- **Flujo Read → Edit**: Necesidad de leer archivos antes de modificarlos
- **Paths absolutos**: Importancia de usar rutas completas para evitar errores
- **Verificación**: Confirmar cambios para asegurar que se aplicaron correctamente

## 1.9 Preparación para el siguiente módulo

Has dominado las herramientas básicas. En el **Módulo 2** aprenderás:
- Búsqueda avanzada con Glob y Grep
- Navegación eficiente en proyectos grandes
- Técnicas de localización de código específico

## 📝 Notas adicionales

- Claude Code mantiene contexto del directorio de trabajo durante toda la sesión
- Cada herramienta tiene parámetros específicos que debes respetar
- La práctica constante mejora la fluidez en el uso de las herramientas
- La documentación personal (como este archivo) es clave para el aprendizaje efectivo