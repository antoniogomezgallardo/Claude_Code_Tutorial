# Aplicación Python de ejemplo
import os
from datetime import datetime

def saludar(nombre):
    return f"¡Hola {nombre} desde Python!"

def obtener_fecha_actual():
    return datetime.now().strftime("%Y-%m-%d %H:%M:%S")

if __name__ == "__main__":
    print(saludar("Claude Code"))
    print(f"Fecha actual: {obtener_fecha_actual()}")