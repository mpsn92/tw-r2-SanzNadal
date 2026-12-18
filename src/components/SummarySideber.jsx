import { useState } from "react";

function SummarySidebar({
  seleccionados,
  categorias,
  subtotal,
  iva,
  total,
  alertas,
  onReset,
  configuracionesGuardadas,
  onGuardarConfig,
  onCargarConfig,
  onEliminarConfig,
  comparacion,
  onToggleComparar,
  onCerrarComparacion,
}) {
  const [nombreConfig, setNombreConfig] = useState("");

  const handleGuardar = (e) => {
    e.preventDefault();
    const nombre = nombreConfig.trim();
    if (!nombre) return;
    const ok = onGuardarConfig(nombre);
    if (ok) setNombreConfig("");
  };

  return (
    <aside className="lg:sticky lg:top-4 lg:self-start">
      <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-5 space-y-5">
        <div>
          <h2 className="text-xl font-black text-gray-900">
            Resumen del presupuesto
          </h2>
          <p className="text-xs text-gray-500">
            Precios con IVA incluido (21%)
          </p>
        </div>

        {/* Piezas elegidas */}
        <ul className="space-y-2">
          {categorias.map((cat) => {
            const pieza = seleccionados[cat.id];
            return (
              <li
                key={cat.id}
                className="flex justify-between items-start text-sm border-b border-gray-100 pb-1"
              >
                <span className="text-gray-500">
                  {cat.icono} {cat.nombre}
                </span>
                <span className="font-semibold text-gray-800 text-right max-w-[60%]">
                  {pieza ? (
                    pieza.nombre
                  ) : (
                    <span className="text-gray-400">Sin seleccionar</span>
                  )}
                </span>
              </li>
            );
          })}
        </ul>

        {/* Alertas de compatibilidad */}
        {alertas.length > 0 && (
          <div className="space-y-2">
            {alertas.map((alerta, i) => (
              <div
                key={i}
                className={`p-3 rounded-lg text-xs font-medium border ${
                  alerta.tipo === "error"
                    ? "bg-red-50 text-red-700 border-red-200"
                    : "bg-yellow-50 text-yellow-800 border-yellow-200"
                }`}
              >
                {alerta.tipo === "error" ? "❌ " : "⚠️ "}
                {alerta.mensaje}
              </div>
            ))}
          </div>
        )}

        {/* Totales */}
        <div className="border-t pt-4 space-y-1 text-sm">
          <div className="flex justify-between text-gray-600">
            <span>Subtotal</span>
            <span>{subtotal.toFixed(2)} €</span>
          </div>
          <div className="flex justify-between text-gray-600">
            <span>IVA (21%)</span>
            <span>{iva.toFixed(2)} €</span>
          </div>
          <div className="flex justify-between text-xl font-black text-gray-900 pt-2 border-t">
            <span>Total</span>
            <span>{total.toFixed(2)} €</span>
          </div>
        </div>

        {/* Reiniciar */}
        <button
          onClick={onReset}
          className="w-full py-2 px-4 rounded-xl border-2 border-red-200 text-red-600 font-bold hover:bg-red-50 transition-colors"
        >
          Reiniciar configuración
        </button>

        {/* Guardar configuración */}
        <form onSubmit={handleGuardar} className="space-y-2 border-t pt-4">
          <label className="text-xs font-bold text-gray-600 uppercase tracking-wide">
            Guardar configuración ({configuracionesGuardadas.length}/3)
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={nombreConfig}
              onChange={(e) => setNombreConfig(e.target.value)}
              placeholder="Ej. PC Gaming Económico"
              className="flex-1 min-w-0 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
              disabled={configuracionesGuardadas.length >= 3}
            />
            <button
              type="submit"
              disabled={
                configuracionesGuardadas.length >= 3 || !nombreConfig.trim()
              }
              className="bg-indigo-600 text-white font-bold px-4 py-2 rounded-lg text-sm hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              Guardar
            </button>
          </div>
          {configuracionesGuardadas.length >= 3 && (
            <p className="text-xs text-amber-600">
              Máximo 3 guardadas. Elimina una para guardar otra.
            </p>
          )}
        </form>

        {/* Lista de configuraciones guardadas */}
        {configuracionesGuardadas.length > 0 && (
          <div className="space-y-2 border-t pt-4">
            <p className="text-xs font-bold text-gray-600 uppercase tracking-wide">
              Guardadas
            </p>
            {configuracionesGuardadas.map((cfg) => (
              <div
                key={cfg.id}
                className="flex items-center justify-between gap-2 bg-gray-50 p-2 rounded-lg text-sm"
              >
                <div className="min-w-0">
                  <p className="font-bold truncate">{cfg.nombre}</p>
                  <p className="text-xs text-gray-500">
                    {cfg.total.toFixed(2)} €
                  </p>
                </div>
                <div className="flex gap-1 shrink-0">
                  <button
                    onClick={() => onCargarConfig(cfg)}
                    className="px-2 py-1 text-xs bg-indigo-100 text-indigo-700 rounded font-bold hover:bg-indigo-200"
                  >
                    Cargar
                  </button>
                  <button
                    onClick={() => onToggleComparar(cfg.id)}
                    className={`px-2 py-1 text-xs rounded font-bold ${
                      comparacion.includes(cfg.id)
                        ? "bg-amber-500 text-white"
                        : "bg-amber-100 text-amber-700 hover:bg-amber-200"
                    }`}
                  >
                    {comparacion.includes(cfg.id) ? "Comparando" : "Comparar"}
                  </button>
                  <button
                    onClick={() => onEliminarConfig(cfg.id)}
                    className="px-2 py-1 text-xs bg-red-100 text-red-600 rounded font-bold hover:bg-red-200"
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Panel de comparación (ampliación) */}
      {comparacion.length === 2 && (
        <div className="mt-4 bg-white rounded-2xl shadow-lg border-2 border-amber-300 p-4">
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-black text-gray-900">Comparativa</h3>
            <button
              onClick={onCerrarComparacion}
              className="text-xs text-gray-500 hover:text-gray-800"
            >
              Cerrar ✕
            </button>
          </div>
          {(() => {
            const [c1, c2] = comparacion.map((id) =>
              configuracionesGuardadas.find((c) => c.id === id),
            );
            if (!c1 || !c2) return null;
            return (
              <div className="grid grid-cols-2 gap-3 text-xs">
                {[c1, c2].map((cfg, idx) => (
                  <div
                    key={cfg.id}
                    className={idx === 0 ? "border-r pr-2" : ""}
                  >
                    <p className="font-bold text-indigo-700 mb-1">
                      {cfg.nombre}
                    </p>
                    <p className="font-black text-base">
                      {cfg.total.toFixed(2)} €
                    </p>
                    <p className="text-gray-500 mt-1">
                      Diferencia:{" "}
                      {idx === 1
                        ? `${(cfg.total - c1.total).toFixed(2)} €`
                        : "—"}
                    </p>
                  </div>
                ))}
              </div>
            );
          })()}
        </div>
      )}
    </aside>
  );
}

export default SummarySidebar;
