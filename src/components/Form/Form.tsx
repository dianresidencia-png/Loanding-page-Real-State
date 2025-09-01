import Image from "next/image";

export function Form() {
  return (
    <div className="p-4 shadow-md rounded-lg bg-white max-w-md mx-auto h-[400px] md:-mr-20">
      <div className="flex items-center gap-4 mb-6">
        <Image
          src="/assets/comercial.png"
          alt="Comercial"
          width={60}
          height={60}
          className="rounded-full"
        />
        <div>
          <h3 className="text-lg font-semibold">Albert Soler</h3>
          <p className="text-sm text-gray-500">Comercial</p>
        </div>
      </div>

      <div className="mb-4">
        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
          Nombre
        </label>
        <input
          type="text"
          name="name"
          id="name"
          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
        />
      </div>

      <div className="mb-4">
        <label htmlFor="telefono" className="block text-sm font-medium text-gray-700 mb-1">
          Teléfono
        </label>
        <input
          type="text"
          name="telefono"
          id="telefono"
          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
        />
      </div>

      <div className="mb-4">
        <label htmlFor="descripcion" className="block text-sm font-medium text-gray-700 mb-1">
          Descripción
        </label>
        <textarea
          name="descripcion"
          id="descripcion"
          rows={3}
          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
        />
      </div>

      <div className="flex justify-end mt-6">
        <button
          type="submit"
          className="bg-orange-500 text-white px-6 py-2 rounded-md hover:bg-orange-600 transition"
        >
          Enviar
        </button>
        <button
          type="submit"
          className="bg-secondary text-white px-6 py-2 rounded-md hover:bg-orange-600 transition mx-1"
        >
          llamar
        </button>
      </div>
    </div>
  );
}
