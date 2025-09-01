import { LiaYoutube, LiaInstagram, LiaLinkedinIn, LiaPinterestP } from 'react-icons/lia'
import { dataFooter } from './Footer.data'
import Link from 'next/link'

export function Footer() {
  return (
    <footer className='bg-black/90 px-4 py-12 md:px-36 md:py-24 text-white'>
      <div className='grid gap-12 grid-cols-2 md:grid-cols-5'>
        {/* Secciones de enlaces */}
        {dataFooter.map(({ id, links }) => (
          <div key={id}>
            {links.map(({ id, name, link }) => (
              <Link
                key={id}
                href={link}
                className='block mb-4 text-base hover:text-gray-300 transition'
              >
                {name}
              </Link>
            ))}
          </div>
        ))}

        {/* Sección de contacto y redes */}
        <div className='md:col-span-1 md:text-right'>
          <h4 className='mb-4 text-xl font-semibold'>Real State MX</h4>
          <p className='text-sm'>Diana: by</p>
          <p className='text-sm mb-4'>TEAM 3 </p>
          <div className='flex gap-4 justify-start md:justify-end'>
            <Link href='#!' aria-label='Instagram'>
              <LiaInstagram className='text-2xl hover:text-pink-500 transition cursor-pointer' />
            </Link>
            <Link href='#!' aria-label='LinkedIn'>
              <LiaLinkedinIn className='text-2xl hover:text-blue-400 transition cursor-pointer' />
            </Link>
            <Link href='#!' aria-label='Pinterest'>
              <LiaPinterestP className='text-2xl hover:text-red-500 transition cursor-pointer' />
            </Link>
            <Link href='#!' aria-label='YouTube'>
              <LiaYoutube className='text-2xl hover:text-red-600 transition cursor-pointer' />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
