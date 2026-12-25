# JSCAMP

El repositorio contiene dos versiones independientes de DevJobs:

- `vanilla/`: versión original con HTML, CSS y JavaScript.
- `react/`: copia actual hecha con React, Vite y SWC; incluye su catálogo y recursos estáticos.

## Ejecutar la versión original

Desde PowerShell:

```powershell
cd vanilla
python -m http.server 8000
```

Abre `http://localhost:8000`.

## Ejecutar la versión React

Necesitas Node.js 20.19+ o 22.12+. Desde PowerShell:

```powershell
cd react
npm install
npm run dev
```

Abre la URL local que muestre Vite. Para compilar la versión React, ejecuta `npm run build` dentro de `react/`; el resultado queda en `react/dist/`.