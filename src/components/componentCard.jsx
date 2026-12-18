function ComponentCard({ opcion, seleccionada, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(opcion)}
      className={`text-left w-full p-4 rounded-xl border-2 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-400 ${
        seleccionada
          ? "border-indigo-600 bg-indigo-50 shadow-md"
          : "border-gray-200 bg-white hover:border-indigo-300 hover:shadow-sm"
      }`}
    >
      <div className="flex justify-between items-start gap-2">
        <h3 className="font-bold text-gray-900 text-sm sm:text-base">
          {opcion.nombre}
        </h3>
        <span className="font-black text-indigo-600 whitespace-nowrap">
          {opcion.precio} €
        </span>
      </div>
      <p className="text-xs text-gray-500 mt-1">{opcion.caracteristicas}</p>
      {seleccionada && (
        <span className="inline-block mt-2 text-xs font-bold text-indigo-700 bg-indigo-100 px-2 py-0.5 rounded-full">
          ✓ Seleccionado
        </span>
      )}
    </button>
  );
}

export default ComponentCard;
