import Image from 'next/image'
import React from 'react'
const PrizeWinnerDisplay: React.FC = () => {
  return (
    <div className="mt-8 rounded-lg bg-gradient-to-r from-black via-red-800 to-orange-700 p-8 text-center text-white shadow-xl">
      <div className="mb-4 ml-8">
        {/* Gift Icon SVG */}
        <Image
          src={'/logo-light.png'}
          width={250}
          height={200}
          alt="Plataforma UFERSA Digital"
        />
      </div>
      <h2 className="mb-3 text-4xl font-extrabold tracking-tight">Parabéns!</h2>
      <p className="mb-2 text-2xl">Usuário apto a receber prêmio!</p>
    </div>
  )
}

export default PrizeWinnerDisplay
