---
name: taste-visual-direction
description: Criterio estético y reglas anti-AI-slop para evitar diseños genéricos de plantilla, gradientes clichés y tarjetas aburridas. Activar antes de diseñar o maquetar cualquier pantalla web.
---

# Taste Visual Direction (Anti-AI-Slop)

## 1. Prohibiciones Estrictas (Anti-Slop)
- **Prohibido** abusar de gradientes violeta/azul genéricos, tarjetas idénticas sin jerarquía, sombras grises sucias (`box-shadow: 0 4px 20px rgba(0,0,0,0.1)` por defecto) o iconos decorativos sin propósito.
- **Prohibido** mostrar badges técnicos de desarrollo (ej. "BD SQLite activa", "Modo demo") en la vista comercial principal si rompen la inmersión del negocio; muévelos al footer discreto o panel de dueño.
- **Prohibido** botones con saltos de línea accidentales (`white-space: nowrap` o ancho suficiente en CTAs).

## 2. Dirección de Arte Obligatoria (Antes de escribir CSS)
Define explícitamente:
1. **Paleta intencional:** Color dominante (fondo), superficie (tarjetas), acento único de acción y texto de alto contraste.
2. **Escala tipográfica con carácter:** Contraste claro entre display (personalidad del rubro) y cuerpo legible.
3. **Densidad y composición:** Espacio negativo generoso en editorial/lujo, o grilla compacta y escaneable en minimarkets/catálogos. Usa asimetría o bloques modulares cuando aporte carácter.

## 3. Checklist de Gusto Visual
- [ ] ¿Se distingue al instante el rubro del negocio sin leer el título?
- [ ] ¿Hay un único punto focal claro arriba del pliegue (*above the fold*)?
- [ ] ¿Todos los botones y badges mantienen una sola línea limpia?
- [ ] ¿La jerarquía de precios, títulos y acciones es inmediata?
