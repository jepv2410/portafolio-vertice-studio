---
name: threejs-builder
description: Build optimized 3D scenes using Three.js / React Three Fiber or procedural Python (bpy) scripts for Blender.
---

# Three.js & Blender Builder

## Three.js / React Three Fiber
- Limita `dpr={[1, 2]}` y reutiliza geometrías/materiales (`InstancedMesh` para repeticiones).
- Libera recursos (`geometry.dispose()`, `material.dispose()`, `texture.dispose()`) al desmontar.
- Iluminación equilibrada (ambient/hemisphere + directional con sombras ajustadas) y controles suaves (`OrbitControls`).

## Blender (`bpy`)
- Scripts idempotentes que limpian o aíslan su colección antes de generar malla/escena.
- Parámetros configurables al inicio del script y exportación automatizable (`.glb` / `.fbx` / `.blend`).
