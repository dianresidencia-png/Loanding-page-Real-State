import Image from "next/image";
import Link from "next/link";

export function Error404() {
    return (
        (
    <main className='min-h-screen flex flex-col items-center justify-center bg-secondary/90 text-white px-4 py-12'>
      {/* Imagen del error */}
      <div className='max-w-md w-full mb-8'>
        <Image
          src='/assets/404-not-found.jpg' 
          alt='404 Página no encontrada'
          width={500}
          height={500}
          className='w-full h-auto object-contain rounded-lg'
        />
      </div>

      {/* Texto descriptivo */}
      <h1 className='text-3xl font-bold mb-4'>404 | Página no encontrada</h1>
      <p className='text-center text-gray-300 mb-6'>
        Lo sentimos, la propiedad que estás buscando no existe.<br />
        Es posible que el enlace esté roto o que la página haya sido eliminada.
      </p>

      {/* Botón para volver al inicio */}
      <Link
        href='/'
        className='px-6 py-2 bg-white text-black rounded hover:bg-gray-200 transition'
      >
        Regresar al inicio
      </Link>
    </main>
    )
)
}
