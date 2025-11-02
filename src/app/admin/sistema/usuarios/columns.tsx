'use client'

import { DataTableActions } from '@/components/client/data-table-actions'
import { Section } from '@/components/client/forms/create-form'
import { Label } from '@/components/client/ui/label'
import { formatDate } from '@/lib/utils'
import { getCitiesOptions, getStatesOptions } from '@/services/server/location'
import { getRolesOptions } from '@/services/server/roles'
import { sendImageToS3 } from '@/services/server/upload'
import { deleteUser } from '@/services/server/usuarios'
import { User } from '@prisma/client'
import { ColumnDef } from '@tanstack/react-table'
import { z } from 'zod'

const STATUS = {
  PENDING: 'Pendente',
  HOMOLOGATION_PENDING: 'Não verificado',
  HOMOLOGATION_REPROVED: 'Reprovado',
  VERIFIED: 'Verificado'
}

export const columns: ColumnDef<User>[] = [
  {
    header: 'CPF',
    accessorKey: 'person.cpf',
    enableGlobalFilter: true
  },
  {
    header: 'Nome',
    accessorKey: 'person.name',
    enableGlobalFilter: true
  },
  {
    header: 'Cidade',
    accessorKey: 'person.city.name',
    enableGlobalFilter: true
  },
  {
    header: 'E-mail',
    accessorKey: 'email',
    enableGlobalFilter: true
  },
  {
    header: 'Papel',
    accessorKey: 'role.name',
    enableGlobalFilter: true
  },
  // {
  //   cell: ({ row }) => {
  //     return <Switch checked={row.original.verified} className="mt-1" />
  //   },
  //   header: 'Verificado'
  // },
  {
    cell: ({ row }) => {
      return <Label>{STATUS[row.original.status]}</Label>
    },
    header: 'Situação'
  },
  {
    header: 'Criação',
    accessorKey: 'createdAt',
    accessorFn: (row) => {
      return formatDate(`${row.createdAt}`)
    }
  },
  {
    id: 'actions',
    cell: ({ row }) => {
      return <DataTableActions row={row} onDelete={deleteUser} />
    }
  }
]

export const getGenderOptions = async () => {
  return [
    {
      value: 'f',
      label: 'Feminino'
    },
    {
      value: 'm',
      label: 'Masculino'
    }
  ]
}

const getStatusOptions = async () => {
  return [
    {
      value: 'PENDING',
      label: 'Pendente'
    },
    {
      value: 'HOMOLOGATION_PENDING',
      label: 'Pendente de Homologação'
    },
    {
      value: 'HOMOLOGATION_REPROVED',
      label: 'Reprovado'
    },
    {
      value: 'VERIFIED',
      label: 'Verificado'
    }
  ]
}

export const fields: Section[] = [
  {
    label: 'Dados Básicos',
    fields: [
      [
        {
          type: 'string',
          field: 'person.name',
          label: 'Nome Completo',
          focus: true
        },
        {
          type: 'string',
          field: 'person.telephone',
          label: 'Telefone'
        }
      ],
      [
        {
          type: 'string',
          field: 'person.cpf',
          label: 'CPF'
        },
        {
          type: 'string',
          field: 'person.cnh',
          label: 'CNH'
        }
      ],
      [
        {
          type: 'date',
          field: 'person.birthDate',
          label: 'Data de Nascimento'
        },
        {
          type: 'relationship',
          loadField: getGenderOptions,
          label: 'Gênero',
          field: 'person.gender'
        }
      ],
      [
        {
          type: 'boolean',
          field: 'person.accident',
          label: 'Sofreu algum acidente?'
        }
      ]
    ]
  },
  {
    label: 'Endereço',
    fields: [
      [
        {
          type: 'string',
          label: 'CEP',
          field: 'person.zipCode',
          focus: true
        },
        {
          type: 'string',
          label: 'Logradouro',
          field: 'person.street'
        }
      ],
      [
        {
          type: 'number',
          label: 'Número',
          field: 'person.addressNumber'
        },
        {
          type: 'string',
          label: 'Complemento',
          field: 'person.addressComplement'
        },
        {
          type: 'string',
          label: 'Bairro',
          field: 'person.district'
        }
      ],
      [
        {
          type: 'relationship',
          label: 'Estado',
          field: 'person.stateId',
          loadField: getStatesOptions
        },
        {
          type: 'relationship',
          label: 'Cidade',
          field: 'person.cityId',
          dependsOn: 'person.stateId',
          loadField: getCitiesOptions
        }
      ]
    ]
  },
  {
    label: 'Documentos',
    fields: [
      [
        {
          type: 'image',
          field: 'person.cnhUrl',
          label: 'Imagem CNH',
          path: 'files/cnh',
          uploadFn: sendImageToS3
        }
      ],
      [
        {
          type: 'image',
          field: 'person.addressProofUrl',
          label: 'Comprovante de Endereço',
          path: 'files/addressProof',
          uploadFn: sendImageToS3
        }
      ]
    ]
  },
  {
    label: 'Dados do Usuário',
    fields: [
      [
        {
          type: 'image',
          field: 'profileImgUrl',
          label: 'Foto de Perfil',
          path: 'files/profileImages',
          uploadFn: sendImageToS3
        }
      ],
      [
        {
          type: 'string',
          label: 'E-mail',
          field: 'email'
        },
        {
          type: 'relationship',
          loadField: getRolesOptions,
          label: 'Papel',
          field: 'roleId'
        }
      ],
      [
        {
          type: 'password',
          label: 'Senha',
          field: 'password'
        },
        {
          type: 'password',
          label: 'Confirmar Senha',
          field: 'password_confirm'
        }
      ]
    ]
  },
  {
    label: 'Situação',
    fields: [
      [
        // {
        //   type: 'boolean',
        //   label: 'Verificado?',
        //   field: 'verified'
        // },
        {
          type: 'relationship',
          loadField: getStatusOptions,
          label: 'Situação',
          field: 'status'
        }
      ]
    ]
  }
]

export const userValidation = z
  .object({
    email: z
      .string({ required_error: 'Campo obrigatório.' })
      .email({ message: 'E-mail inválido.' }),
    password: z.string().optional(),
    password_confirm: z.string().optional(),
    // verified: z.boolean(),
    status: z.string(),
    roleId: z.string(),
    person: z.object({
      name: z.string(),
      cpf: z.string(),
      gender: z.string(),
      birthDate: z.date(),
      telephone: z.string(),
      cnh: z.string(),
      cnhUrl: z.string().optional().nullable(),
      addressProofUrl: z.string().nullable(),
      zipCode: z.string().nullable(),
      street: z.string().nullable(),
      addressNumber: z.number().nullable(),
      addressComplement: z.string().nullable(),
      district: z.string().nullable(),
      cityId: z.string().nullable(),
      stateId: z.string().nullable(),
      accident: z.boolean().optional()
    }),
    profileImgUrl: z.string().optional().nullable()
  })
  .refine((schema) => schema.password === schema.password_confirm, {
    message: "Passwords don't match"
  })
