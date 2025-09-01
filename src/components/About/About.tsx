import Image from "next/image";
import { Transition } from "../Transition";

export function About() {
    return (
        
        <Transition className="grid px-4 py-8 md:py-44 md:mx-36 md:grid-cols-2">
            <div className="flex flex-col items-center justify-center max-w-xl mb-7" id="about">
                <h4 className="text-secondary">Sobre nosotros</h4>
                <h2 className="my-4 text-3xl font-semibold"> Más de 1,000 viviendas disponibles para la vente</h2>
                <p className="mb-10 mt-7">En RealState MX, creemos que un hogar es mucho más que una propiedad: es el inicio de nuevas historias, el refugio de los sueños y el espacio donde la vida cobra sentido. Somos un equipo apasionado por conectar personas con lugares que realmente les representen.</p>    
                <button className="px-4 py-3 text-white transition-all duration-200 rounded-lg bg-secondary hover:bg-black"> Cargar más</button>
            </div>
            <div className="flex items-center justify-center">
                <Image src="/assets/house.jpeg" alt="About" width={350} height={450} className="w-auto h-auto" priority />

            </div>

        </Transition>
    )
}
