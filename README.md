# TW-R2 · Configurador de presupuesto de un PC

Aplicación interactiva para montar un ordenador pieza a pieza, desarrollada con **React** (Vite) y **Tailwind CSS**. Calcula el precio total con IVA, detecta incompatibilidades básicas (socket de procesador/placa y potencia de la fuente) y permite guardar hasta 3 configuraciones en `localStorage`, cargarlas, compararlas y filtrar piezas por gama de precio.

**Autor/a:** Mari Paz Sanz Nadal
**Asignatura:** Diseño de interfaces
**Curso:** DAW
**Código del ejercicio:** TW-R2

---

## Tecnologías utilizadas

- [React 18](https://react.dev/) con [Vite](https://vitejs.dev/).
- [Tailwind CSS v4](https://tailwindcss.com/) integrado mediante el plugin oficial `@tailwindcss/vite`.
- JavaScript moderno (Hooks: `useState`, `useMemo`, `useEffect`).
- `localStorage` para persistencia de configuraciones guardadas.
- **Sin archivos CSS propios**: todo el diseño se ha maquetado con clases de utilidad de Tailwind.

---

## Requisitos previos

- **Node.js** en versión LTS (≥ 18) y **npm** instalados.
- Editor recomendado: Visual Studio Code.
- Git configurado y cuenta en GitHub o GitLab.

---

## Instalación y ejecución

1. Clona el repositorio:

   ```bash
   git clone https://github.com/[tu-usuario]/tw-r2-[apellido].git
   cd tw-r2-[apellido]
   ```

2. Instala las dependencias:

```
bash
npm install
```

3. Arranca el servidor de desarrollo:

**bash**

```
npm run dev
```

4. Genera la build de producción:

**bash**

```
npm run build
npm run preview
```

tw-r2-[apellido]/
├── src/
│ ├── components/
│ │ ├── ComponentCard.jsx
│ │ ├── CategorySection.jsx
│ │ └── SummarySidebar.jsx
│ ├── data/
│ │ └── componentes.json
│ ├── App.jsx
│ ├── index.css
│ └── main.jsx
├── vite.config.js  
├── package.json
└── README.md
