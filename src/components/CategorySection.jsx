import ComponentCard from "./ComponentCard";

function CategorySection({ categoria, seleccionada, onSelect }) {
  return (
    <section className="mb-8">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-2xl">{categoria.icono}</span>
        <h2 className="text-xl font-extrabold text-gray-800">
          {categoria.nombre}
        </h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
        {categoria.opciones.map((opcion) => (
          <ComponentCard
            key={opcion.id}
            opcion={opcion}
            seleccionada={seleccionada?.id === opcion.id}
            onSelect={onSelect}
          />
        ))}
      </div>
    </section>
  );
}

export default CategorySection;
