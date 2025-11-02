import IconSearch from '../icons/search'
import { Flex } from './flex'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { cn } from '@/lib/utils'

export default function SearchInput({
  className
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <Flex
      className={cn(
        'w-full max-w-[600px] items-center rounded-full bg-slate-300/50 px-2 drop-shadow-lg',
        className
      )}
    >
      <Input
        placeholder="Digite aqui o serviço desejado ou sua dúvida"
        className={`placeholder:text-md border-none text-primary-foreground 
        shadow-none placeholder:text-primary-foreground 
        focus-visible:border-none focus-visible:ring-transparent
        focus-visible:ring-offset-0`}
      />
      <Button
        variant={'link'}
        size={'sm'}
        className="rounded-full text-primary-foreground"
      >
        <IconSearch />
      </Button>
    </Flex>
  )
}
