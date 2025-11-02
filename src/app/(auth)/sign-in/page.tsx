import { Flex } from '@/components/client/flex'
import { SignInForm } from '@/components/client/forms/sign-in-form'
import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Pilote Seguro - Autenticação',
  description: 'Acesso à área administrativa do Projeto Pilote Seguro.'
}

export default function AuthenticationPage() {
  return (
    <>
      <div className="container relative grid h-screen items-center justify-center lg:max-w-none lg:grid-cols-2 lg:px-0">
        <div className="relative hidden h-full flex-col bg-muted p-10 text-white dark:border-r lg:flex">
          <div className="absolute inset-0 bg-zinc-900 bg-[url('/backgrounds/sign-in.png')] bg-cover bg-right" />
        </div>
        <div className="p-8">
          <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
            <Image
              src={'/logo-light.png'}
              width={1280}
              height={800}
              alt="Plataforma UFERSA Digital"
            />
            <SignInForm callbackUrl="/admin" />
            <Flex className="w-full justify-evenly text-sm text-slate-400">
              <Link
                href="/terms"
                className="underline-offset-4 hover:from-neutral-400 hover:text-slate-600 hover:underline"
              >
                Termos de Serviço
              </Link>
              <p className="text-slate-200">|</p>
              <Link
                href="/privacy"
                className="underline-offset-4 hover:from-neutral-400 hover:text-slate-600 hover:underline"
              >
                Política de Privacidade
              </Link>
            </Flex>
          </div>
        </div>
      </div>
    </>
  )
}
