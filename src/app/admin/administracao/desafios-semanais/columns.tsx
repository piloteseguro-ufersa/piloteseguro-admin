/* eslint-disable react-hooks/rules-of-hooks */
'use client'

import { DataTableActions } from '@/components/client/data-table-actions'
import { Fields } from '@/components/client/forms/create-form'
import { formatDate } from '@/lib/utils'
import { getScoresOptions } from '@/services/server/score'
import { Challenge, ScoreType, WeeklyChallenge } from '@prisma/client'
import { ColumnDef } from '@tanstack/react-table'
import { z } from 'zod'
import {Flex} from "@/components/client/flex";
import { Button } from '@/components/client/ui/button'
import IconListOl from "@/components/icons/list";
import {usePathname, useRouter} from "next/navigation";
import {endSeason} from "@/services/server/season";



//Desafios Semanais/WeeklyChallenge (Pai)
export const columns: ColumnDef<
  WeeklyChallenge & { challenges: Challenge[]; _count: { challenges: number } }
>[] = [
  {
    header: 'Início',
    accessorFn: (row) => {
      return formatDate(`${row.startAt}`)
    }
  },
  {
    header: 'Fim',
    accessorFn: (row) => {
      return formatDate(`${row.endAt}`)
    }
  },
  {
    header: 'Qtd. Desafios',
    accessorFn: (row) => {
      return row._count?.challenges ?? 0
    }
  },
  {
    id: 'actions',
    cell: ({ row }) => {
      const router = useRouter();
      const path = usePathname();

      return (
          <Flex className="flex items-center justify-end space-x-1 md:flex-row">
            <Button
                title="Desafios"
                variant={'outline'}
                size={'xs'}
                onClick={() => {
                  router.push(`${path}/${row.original.id}/desafios`)
                }}
                className="hover:text-lg"
            >
              <IconListOl />
            </Button>
            <DataTableActions row={row} onDelete={endSeason} />
          </Flex>
      )
    }
  }
]

export const weekChallengeValidation = z.object({
  startAt: z.date({ required_error: 'Campo Obrigatório' }),
  endAt: z.date({ required_error: 'Campo Obrigatório' })
  //challenges: z.any({required_error: "Crie ao menos um desafio para essa semana"}),
})

export const addFields: Fields = [
  [
    {
      type: 'date',
      field: 'startAt',
      label: 'Início'
    },
    {
      type: 'date',
      field: 'endAt',
      label: 'Fim'
    }
  ]
]

//Desafios/Challange (Filhos)

export const addDesafioFields: Fields = [
  [
    {
      type: 'relationship',
      field: 'scoreTypeId',
      label: 'Score',
      //@ts-ignore
      loadField: getScoresOptions
    },
    {
      type: 'string',
      field: 'link',
      label: 'Url'
    }
  ]
]
export const columnsChallenges: ColumnDef<
  Challenge & { weeklyChallenge: WeeklyChallenge; scoreType: ScoreType }
>[] = [
  {
    header: 'Score',
    accessorFn: (row) => {
      return row.scoreType.name
    }
  },
  {
    header: 'Pts',
    accessorFn: (row) => {
      return row.scoreType.score
    }
  },
  {
    header: 'Url',
    accessorFn: (row) => {
      return row.link
    }
  },
  {
    id: 'actions',
    cell: ({ row }) => {
      return <DataTableActions row={row} />
    }
  }
]

export const challengeValidation = z.object({
  link: z.string({ required_error: 'Informe uma URL para o vídeo' }).optional(),
  scoreTypeId: z.number({ required_error: 'Score não selecionado' })
})
