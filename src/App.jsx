import { useState, useMemo, useEffect } from "react";
import datos from "./data/componentes.json";
import CategorySection from "./components/CategorySection";
import SummarySidebar from "./components/SummarySideber";

const { categorias } = datos;
const IVA = 0.21;
function App() {
  // 1. Piezas seleccionadas por categoría
  const [seleccionados, setSeleccionados] = useState({});
  // 2. Configuraciones guardadas (máx. 3)
  const [guardadas, setGuardadas] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("pc_configs_tw_r2") || "[]");
    } catch {
      return [];
    }
  });
  // 3. Ampliación: filtro por gama de precio
  const [gamaPrecio, setGamaPrecio] = useState("todas");
  // 4. Ampliación: comparar dos configuraciones
  const [comparacion, setComparacion] = useState([]);

  // Persistencia en localStorage (useEffect)
  useEffect(() => {
    localStorage.setItem("pc_configs_tw_r2", JSON.stringify(guardadas));
  }, [guardadas]);

  // Seleccionar/deseleccionar pieza
  const handleSelect = (categoriaId, opcion) => {
    setSeleccionados((prev) => {
      if (prev[categoriaId]?.id === opcion.id) {
        const copia = { ...prev };
        delete copia[categoriaId];
        return copia;
      }
      return { ...prev, [categoriaId]: opcion };
    });
  };

  // Cálculos con useMemo
  const { subtotal, iva, total, alertas } = useMemo(() => {
    const piezas = Object.values(seleccionados);
    const subtotal = piezas.reduce((acc, p) => acc + p.precio, 0);
    const iva = subtotal * IVA;
    const total = subtotal + iva;

    const alertas = [];

    // Compatibilidad 1: socket CPU ↔ placa base
    const cpu = seleccionados.procesador;
    const placa = seleccionados.placa;
    if (cpu && placa && cpu.socket !== placa.socket) {
      alertas.push({
        tipo: "error",
        mensaje: `Socket incompatible: el procesador (${cpu.socket}) no coincide con la placa base (${placa.socket}).`,
      });
    }

    // Compatibilidad 2: potencia de la fuente
    const fuente = seleccionados.fuente;
    const gpu = seleccionados.gpu;
    if (fuente) {
      const consumo = (cpu?.consumo || 0) + (gpu?.consumo || 0) + 100; // 100W base para el resto
      if (fuente.vatios < consumo) {
        alertas.push({
          tipo: "error",
          mensaje: `Fuente insuficiente: se necesitan ~${consumo}W y la fuente es de ${fuente.vatios}W.`,
        });
      } else if (fuente.vatios < consumo * 1.2) {
        alertas.push({
          tipo: "aviso",
          mensaje: `Fuente ajustada: ${fuente.vatios}W puede quedarse justa (recomendado ≥ ${Math.ceil(consumo * 1.2)}W).`,
        });
      }
    }

    return { subtotal, iva, total, alertas };
  }, [seleccionados]);

  // Filtrar opciones por gama de precio (ampliación)
  const categoriasFiltradas = useMemo(() => {
    if (gamaPrecio === "todas") return categorias;
    return categorias.map((cat) => ({
      ...cat,
      opciones: cat.opciones.filter((op) => {
        if (gamaPrecio === "economica") return op.precio < 100;
        if (gamaPrecio === "media") return op.precio >= 100 && op.precio <= 300;
        if (gamaPrecio === "alta") return op.precio > 300;
        return true;
      }),
    }));
  }, [gamaPrecio]);

  // Guardar configuración (máximo 3)
  const handleGuardarConfig = (nombre) => {
    if (guardadas.length >= 3) return false;
    const nueva = {
      id: crypto.randomUUID(),
      nombre,
      seleccionados,
      total,
      fecha: new Date().toLocaleString("es-ES"),
    };
    setGuardadas((prev) => [...prev, nueva]);
    return true;
  };

  // Cargar configuración
  const handleCargarConfig = (cfg) => {
    setSeleccionados(cfg.seleccionados);
  };

  // Eliminar configuración guardada
  const handleEliminarConfig = (id) => {
    setGuardadas((prev) => prev.filter((c) => c.id !== id));
    setComparacion((prev) => prev.filter((cId) => cId !== id));
  };

  // Reiniciar configuración actual
  const handleReset = () => {
    setSeleccionados({});
    setComparacion([]);
  };

  // Ampliación: comparar (máximo 2)
  const handleToggleComparar = (id) => {
    setComparacion((prev) => {
      if (prev.includes(id)) return prev.filter((cId) => cId !== id);
      if (prev.length >= 2) return [prev[1], id];
      return [...prev, id];
    });
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-gray-900 text-white py-6 px-4 shadow-md">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black">
              🖥️ Configurador de PC
            </h1>
            <p className="text-gray-400 text-sm">
              Monta tu equipo pieza a pieza y comprueba la compatibilidad
            </p>
          </div>
          <div className="flex items-center gap-2">
            <label
              htmlFor="gama"
              className="text-xs text-gray-300 font-semibold"
            >
              Filtrar piezas por precio:
            </label>
            <select
              id="gama"
              value={gamaPrecio}
              onChange={(e) => setGamaPrecio(e.target.value)}
              className="bg-gray-800 border border-gray-700 text-white text-sm rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            >
              <option value="todas">Todas las gamas</option>
              <option value="economica">Económica (&lt; 100 €)</option>
              <option value="media">Media (100–300 €)</option>
              <option value="alta">Alta (&gt; 300 €)</option>
            </select>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-4 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          {categoriasFiltradas.map((categoria) => (
            <CategorySection
              key={categoria.id}
              categoria={categoria}
              seleccionada={seleccionados[categoria.id]}
              onSelect={(opcion) => handleSelect(categoria.id, opcion)}
            />
          ))}
        </div>

        <div>
          <SummarySidebar
            seleccionados={seleccionados}
            categorias={categorias}
            subtotal={subtotal}
            iva={iva}
            total={total}
            alertas={alertas}
            onReset={handleReset}
            configuracionesGuardadas={guardadas}
            onGuardarConfig={handleGuardarConfig}
            onCargarConfig={handleCargarConfig}
            onEliminarConfig={handleEliminarConfig}
            comparacion={comparacion}
            onToggleComparar={handleToggleComparar}
            onCerrarComparacion={() => setComparacion([])}
          />
        </div>
      </main>
    </div>
  );
}
export default App;
