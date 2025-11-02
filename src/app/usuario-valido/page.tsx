import PrizeWinnerDisplay from '@/components/client/prize-winner-display'

export default async function UsuarioValidoPage() {
  return (
    <div className="flex w-full">
      <div className="flex w-full items-center justify-center">
        {/* Component showing the user won a prize */}
        <PrizeWinnerDisplay />
      </div>
    </div>
  )
}
