# Evidencias de Práctica - Semana 04
**Asignatura:** Desarrollo de Aplicaciones Web  
**Estudiante:** COCA HUARI MARIO MAXIMO

## 1. Descripción Técnica
Se implementó una animación interactiva utilizando **Vanilla JS** y **Canvas API**. 
- **Encapsulamiento:** Se utilizó una **IIFE** para proteger el scope global.
- **Gestión de Estado:** Se aplicaron **Closures** para retener la posición y velocidad de la partícula entre frames.
- **Renderizado:** Se empleó `requestAnimationFrame` para asegurar una sincronización óptima con el refresco de pantalla.

## 2. Métricas de Rendimiento (DevTools)
Tras analizar la ejecución en la pestaña **Performance** de Chrome:
- **FPS Promedio:** 60 FPS (Estable)[cite: 1].
- **Uso de Memoria:** [Ejemplo: 12.5 MB] (Sin fugas detectadas)[cite: 1].
- **Optimización:** No se detectó *Layout Thrashing* al usar `classList` para los cambios de estilo[cite: 1].
