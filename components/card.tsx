import React from 'react'
import Encabesado from './Encabesado'
import Description from './Description'
import "@/components/card.css"
interface datos{
    imagen1: string,
    ialt1: string,
    ejercicio1: string,
    e_description1: string,
    imagen2: string,
    ialt2: string,
    ejercicio2: string,
    e_description2: string,
    imagen3: string,
    ialt3: string,
    ejercicio3: string,
    e_description3: string,
    imagen4: string,
    ialt4: string,
    ejercicio4: string,
    e_description4: string,
}

export default function ({imagen1, ialt1, ejercicio1,e_description1,
    imagen2, ialt2, ejercicio2,e_description2,
    imagen3, ialt3, ejercicio3,e_description3,
    imagen4, ialt4, ejercicio4,e_description4}: datos) {
  return (
    <div className='card'>
        <Encabesado/>
        <Description
        imagen={imagen1}
        ialt={ialt1}
        ejercicio={ejercicio1}
        e_description={e_description1}
        />
        <Description
        imagen={imagen2}
        ialt={ialt2}
        ejercicio={ejercicio2}
        e_description={e_description2}
        />
        <Description
        imagen={imagen3}
        ialt={ialt3}
        ejercicio={ejercicio3}
        e_description={e_description3}
        />
        <Description
        imagen={imagen4}
        ialt={ialt4}
        ejercicio={ejercicio4}
        e_description={e_description4}
        />

    </div>
  )
}
