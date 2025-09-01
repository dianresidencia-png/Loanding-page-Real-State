"use client"

import { Transition } from "../Transition"
import { Slider } from "./Slider"

export function Services() {
    return (
        <Transition className="grid px-4 py-8 md:py-44 md:px-36 md:grid-cols-2 md:gap-28" >
            <div className="max-w-xl mb-7">
                <h4 className="text-secondary"> Servicios </h4>
                <h2 className="my-4 text-3xl font-semibold"> Promociona tu vivienda para rentarla o adquirarla</h2>
                <p className="mb-10 mt-7 ">En RealState MX, entendemos que cada propiedad cuenta una historia y cada cliente busca mucho más que solo un espacio. Por eso, nuestros servicios están diseñados para acompañarte en cada paso del proceso, con atención personalizada y soluciones a tu medida</p>
            </div>
            <div className="flex items-center justify-center">
                <Slider />

            </div>
        </Transition>
    )
}
