'use client'

import { Flex } from '@/components/client/flex'
import { Combobox } from '@/components/client/forms/combobox'
import { Button } from '@/components/client/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from '@/components/client/ui/card'
import { Form } from '@/components/client/ui/form'
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger
} from '@/components/client/ui/tabs'
import IconArtboardLine from '@/components/icons/sidebar/artboard-line'
import IconTestcafe from '@/components/icons/sidebar/tests'
import IconUsers from '@/components/icons/sidebar/users'

import { countEnrollments } from '@/services/server/enrollments'
import { getCitiesOptions, getStatesOptions } from '@/services/server/location'
import {
  countAgeUsers,
  countCertificateBanner,
  countCertificateUsers,
  countInteractionUsers,
  countSignUpBanner,
  countSignUpUsers
} from '@/services/server/usuarios'
import { X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { Input } from '../../../components/client/ui/input'
import { Label } from '../../../components/client/ui/label'
import { getGenderOptions } from '../sistema/usuarios/columns'
import AgeChart from './age-chart'
import CertificateChart from './certificate-chart'
import InteractionChart from './interactions-chart'
import SignUpChart from './signup-chart'
import UserCertificate from './user-certificate'
import UserList from './user-list'
import UserReport from './user-report'

export type TTotalByAge = {
  userAge: number
  count: number
}

type TData = {
  totalUsers: number
  totalCertificates: number
  totalEnrollments: any
  totalByAge: TTotalByAge[] | boolean
  totalSignUpByUsers: any
  totalInteractionByUsers: any
  totalCertificatesByUsers: any
}

export default function DashBoard() {
  const [data, setData] = useState<TData>()
  const [state, setState] = useState<string>()
  const [city, setCity] = useState<string>()
  const [gender, setGender] = useState<string>()
  const [start, setStart] = useState<string>()
  const [end, setEnd] = useState<string>()

  const form = useForm({})

  function handleSelectState(value: string) {
    setState(value)
  }

  function handleSelectCity(value: string) {
    setCity(value)
  }

  function handleSelectGender(value: string) {
    setGender(value)
  }

  function handleSelectStart(value: any) {
    form.setValue('start', value)
    setStart(value)
  }

  function handleSelectEnd(value: string) {
    form.setValue('end', value)
    setEnd(value)
  }

  useEffect(() => {
    async function loadData() {
      const totalUsers = await countSignUpBanner(
        state,
        city,
        gender,
        start,
        end
      )

      const totalCertificates = await countCertificateBanner(
        state,
        city,
        gender,
        start,
        end
      )

      const totalEnrollments = await countEnrollments(
        state,
        city,
        gender,
        start,
        end
      )

      const totalByAge = await countAgeUsers(state, city, gender)

      const totalSignUpByUsers = await countSignUpUsers(
        state,
        city,
        gender,
        start,
        end
      )

      const totalInteractionByUsers = await countInteractionUsers(
        state,
        city,
        gender,
        start,
        end
      )

      const totalCertificatesByUsers = await countCertificateUsers(
        state,
        city,
        gender,
        start,
        end
      )

      setData({
        totalUsers,
        totalCertificates,
        totalEnrollments,
        totalByAge,
        totalSignUpByUsers,
        totalInteractionByUsers,
        totalCertificatesByUsers
      })
    }

    loadData()
  }, [form, state, city, gender, start, end])

  if (!data) return <>Coletando dados...</>

  return (
    <div className="flex-col md:flex">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(() => {})}>
          <Flex className="flex-1 flex-col gap-4 p-0 px-4 md:flex-row">
            <Flex className=" gap-2">
              <Controller
                control={form.control}
                name={'state'}
                render={({ field, fieldState }) => {
                  fieldState.isTouched

                  return (
                    <Combobox
                      loadOptions={getStatesOptions}
                      label={'Estado'}
                      control={form.control}
                      handleSelect={handleSelectState}
                      // autoFocus={formField.focus}
                      {...field}
                      direction={'row'}
                    />
                  )
                }}
              ></Controller>
            </Flex>
            <Flex className=" gap-2">
              <Controller
                control={form.control}
                name={'city'}
                render={({ field, fieldState }) => {
                  fieldState.isTouched

                  return (
                    <Combobox
                      loadOptions={getCitiesOptions}
                      dependsOn={state}
                      label={'Cidade'}
                      control={form.control}
                      handleSelect={handleSelectCity}
                      // autoFocus={formField.focus}
                      {...field}
                      direction={'row'}
                    />
                  )
                }}
              ></Controller>
            </Flex>
            <Flex className=" gap-2">
              <Controller
                control={form.control}
                name={'gender'}
                render={({ field, fieldState }) => (
                  <Combobox
                    loadOptions={getGenderOptions}
                    label={'Gênero'}
                    control={form.control}
                    handleSelect={handleSelectGender}
                    // autoFocus={formField.focus}
                    {...field}
                    direction={'row'}
                  />
                )}
              ></Controller>
            </Flex>
            <Flex className=" gap-2">
              <Controller
                control={form.control}
                name={'start'}
                render={({ field, fieldState }) => {
                  fieldState.isTouched

                  return (
                    <>
                      <Label className="text-md mt-2">Início</Label>
                      <Input
                        type="date"
                        {...field}
                        value={
                          typeof field.value === 'object'
                            ? field.value?.toISOString().substring(0, 10)
                            : field.value?.substring(0, 10)
                        }
                        onChange={(evt) => {
                          const dt = new Date(evt.target.value)
                          const dtDateOnly: any = new Date(
                            dt.valueOf() + dt.getTimezoneOffset() * 60 * 1000
                          )

                          handleSelectStart(dtDateOnly)
                        }}
                      />
                    </>
                  )
                }}
              ></Controller>
            </Flex>
            <Flex className=" gap-2">
              <Controller
                control={form.control}
                name={'end'}
                render={({ field, fieldState }) => {
                  fieldState.isTouched

                  return (
                    <>
                      <Label className="text-md mt-2">Fim</Label>
                      <Input
                        type="date"
                        {...field}
                        value={
                          typeof field.value === 'object'
                            ? field.value?.toISOString().substring(0, 10)
                            : field.value?.substring(0, 10)
                        }
                        onChange={(evt) => {
                          const dt = new Date(evt.target.value)
                          const dtDateOnly: any = new Date(
                            dt.valueOf() + dt.getTimezoneOffset() * 60 * 1000
                          )

                          handleSelectEnd(dtDateOnly)
                        }}
                      />
                    </>
                  )
                }}
              ></Controller>
            </Flex>

            <Button
              title="Limpar Filtros"
              size={'sm'}
              onClick={() => {
                setState(undefined)
                setCity(undefined)
                setGender(undefined)
                setStart(undefined)
                setEnd(undefined)

                form.reset()
                form.setValue('end', '')
                form.setValue('start', '')
              }}
            >
              Limpar Filtro <X className="h-4 w-4" />
            </Button>
          </Flex>
        </form>
      </Form>

      <div className="flex-1 space-y-4 p-4 pt-4">
        <Tabs defaultValue="graphs" className="col-span-4">
          <TabsList className="flex w-full justify-start">
            <TabsTrigger key={'graphs'} value={'graphs'}>
              Gráficos
            </TabsTrigger>
            <TabsTrigger key={'allCities'} value={'allCities'}>
              Concluidos
            </TabsTrigger>
            <TabsTrigger key={'noticeCities'} value={'noticeCities'}>
              Certificados
            </TabsTrigger>
            <TabsTrigger key={'listagem'} value={'listagem'}>
              Selecionados
            </TabsTrigger>
          </TabsList>
          <TabsContent value={'graphs'} className="gap-2 space-y-4 p-2 pb-6">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <Card className="bg-slate-500 text-white">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-md font-medium">
                    Usuários Cadastrados
                  </CardTitle>
                  <IconUsers width={32} height={32} />
                </CardHeader>
                <CardContent>
                  <div className="mb-1 text-4xl font-bold">
                    {data.totalUsers}
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-slate-600 text-white">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-md font-medium">
                    Certificados emitidos
                  </CardTitle>
                  <IconArtboardLine width={32} height={32} />
                </CardHeader>
                <CardContent>
                  <div className="text-4xl font-bold">
                    {data.totalCertificates}
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-slate-500 text-white">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-md font-medium">
                    Concluidos
                  </CardTitle>
                  <IconTestcafe width={32} height={32} />
                </CardHeader>
                <CardContent>
                  <div className="text-4xl font-bold">
                    {data.totalEnrollments}
                  </div>
                </CardContent>
              </Card>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <Card className="col-span-2">
                <CardHeader>
                  <CardTitle>Cadastros</CardTitle>
                </CardHeader>
                <CardContent>
                  <SignUpChart data={data.totalSignUpByUsers} />
                </CardContent>
              </Card>
              <Card className="col-span-2">
                <CardHeader>
                  <CardTitle>Idade</CardTitle>
                  <CardDescription></CardDescription>
                </CardHeader>
                <CardContent>
                  <AgeChart data={data.totalByAge} />
                </CardContent>
              </Card>
              <Card className="col-span-2">
                <CardHeader>
                  <CardTitle>Interações</CardTitle>
                  <CardDescription></CardDescription>
                </CardHeader>
                <CardContent>
                  <InteractionChart data={data.totalInteractionByUsers} />
                </CardContent>
              </Card>
              <Card className="col-span-2">
                <CardHeader>
                  <CardTitle>Certificados</CardTitle>
                  <CardDescription></CardDescription>
                </CardHeader>
                <CardContent>
                  <CertificateChart data={data.totalCertificatesByUsers} />
                </CardContent>
              </Card>
            </div>
          </TabsContent>
          <TabsContent value={'allCities'} className="gap-2 space-y-4 p-2 pb-6">
            <UserReport
              state={state}
              city={city}
              gender={gender}
              start={start}
              end={end}
            />
          </TabsContent>
          <TabsContent
            value={'noticeCities'}
            className="gap-2 space-y-4 p-2 pb-6"
          >
            <UserCertificate
              state={state}
              city={city}
              gender={gender}
              start={start}
              end={end}
            />
          </TabsContent>
          <TabsContent value={'listagem'} className="gap-2 space-y-4 p-2 pb-6">
            <UserList state={state} city={city} gender={gender} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
