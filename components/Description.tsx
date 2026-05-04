import React from 'react'
import Image from 'next/image'
import "@/components/Description.css"

interface datos{
    imagen: string,
    ialt: string,
    ejercicio: string,
    e_description: string,
}

export default function Description({imagen, ialt, ejercicio,e_description}: datos) {
  return (
    <div className='line'>
        <div className='line_i'>
            <Image
            src={imagen}
            alt={ialt}
            width={68}
            height={67}
            />
            <div className='des'>
                <span className='ejer'>{ejercicio}</span>
                <span className='d_ejer'>{e_description}</span>
            </div>
        </div>
        
        <Image
            src="/Icons.svg"
            alt="icono flecha"
            width={24}
            height={24}
        />
    </div>
  )
}
