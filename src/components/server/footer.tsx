import { Flex, FlexCol } from '../client/flex'
import { Button } from '../client/ui/button'
import IconChatbubblesSharp from '../icons/chat-bubbles'
import IconEarHearing from '../icons/ear-hearing'
import IconMapPin from '../icons/map-pin'
import IconTelephone from '../icons/telephone'
import Image from 'next/image'

export default function Footer() {
  return (
    <Flex className="w-full justify-center bg-gray-500 p-6 md:py-8 lg:py-10">
      <FlexCol className="w-full max-w-[1024px] items-center justify-between gap-8 p-0 pr-4 text-white md:flex-row">
        <Image
          src={'/ufersa-logo-white.svg'}
          width={250}
          height={80}
          className="max-w-full"
          alt=""
        />
        <FlexCol className="flex-1 gap-2 text-sm">
          <Flex className="items-center gap-2">
            <IconTelephone className="h-5 min-w-fit" />
            <p>+55 (84) 3317-8200</p>
          </Flex>
          <Flex className="items-center gap-2">
            <IconMapPin className="h-5 min-w-fit" />
            <p>
              Av. Francisco Mota, 572. Bairro Costa e Silva. Mossoró/RN. CEP:
              59.625-900
            </p>
          </Flex>
        </FlexCol>
        <Flex className="min-w-fit gap-1 md:flex-col">
          <Button variant={'outline'} size={'sm'} className="gap-1">
            <IconChatbubblesSharp />
            Fale Conosco
          </Button>
          <Button variant={'tertiary'} size={'sm'} className="gap-1">
            <IconEarHearing />
            Ouvidoria
          </Button>
        </Flex>
      </FlexCol>
    </Flex>
  )
}
