'use client'

import {Course, Season} from "@prisma/client";
import { ColumnDef } from '@tanstack/react-table'
import { z } from 'zod'
import {formatDate} from "@/lib/utils";
import {Fields, Section} from "@/components/client/forms/create-form";
import {getCoursesOptions} from "@/services/server/course";
import {Switch} from "@/components/client/ui/switch";
import {DataTableActions} from "@/components/client/data-table-actions";
import {endSeason} from "@/services/server/season";
import {Flex} from "@/components/client/flex";
import IconListOl from "@/components/icons/list";
import {Button} from "@/components/client/ui/button";
import {usePathname, useRouter} from "next/navigation";

export const columns: ColumnDef<Season & { course: Course, isActive: boolean}>[] = 
    [
        {
            header: 'Curso',
            accessorKey: 'course.name',
            enableGlobalFilter: true
        },
        {
            header: 'Início',
            accessorFn: (row) => {
                return formatDate(`${row.startDate}`)
            },
        },
        {
            header: 'Fim',
            accessorFn: (row) => {
                return formatDate(`${row.endDate}`, )
            },
        },
        {
            header: "Ativo",
            cell: ({ row }) => {
                return <Switch checked={row.original.isActive} className="mt-1" />
            },
        },
        {
            header: 'Ações',
            id: 'actions',
            cell: ({ row }) => <ActionCell row={row} />,
        }
    ];


const ActionCell = ({ row }: { row: any }) => {
    const router = useRouter();
    const path = usePathname();

    return (
        <Flex className="flex items-center justify-end space-x-1 md:flex-row">
            <Button
                title="Visualizar Resultados"
                variant={'tertiary'}
                size={'xs'}
                onClick={() => {
                    router.push(`${path}/${row.original.id}/resultados/`);
                }}
            >
                <IconListOl />
            </Button>
            <DataTableActions
                row={row}
                onDelete={endSeason}
                messageTitle="Deseja finalizar essa Temporada?"
                messageDescription="Ao realizar essa ação, a data final da temporada será alterada automaticamente para hoje"
            />
        </Flex>
    );
};

export const seasonValidation = z.object({
    
    startDate: z.date({required_error: "Campo Obrigatório"}),
    endDate: z.date({required_error: "Campo Obrigatório"}),
    courseId: z.string({required_error: "Curso obrigatório"})
});


export const addFields: Fields = [
    [
        {
            type: "relationship",
            field: "courseId",
            label: "Curso",
            loadField: getCoursesOptions
        },
    ],
    [
        {
            type: "date",
            field: "startDate",
            label: "Início",
        },
        {
            type: "date",
            field: "endDate",
            label: "Fim",
        }
    ],
];


export const addFieldsSection: Section[] = [
    {
        label: "Selecione o Curso",
        fields: [
            [
                {
                    type: "relationship",
                    field: "courseId",
                    label: "Curso",
                    loadField: getCoursesOptions
                }
            ]
        ]
    },
    {
        label: "Período da Temporada",
        fields: [
            [
                {
                    type: "date",
                    field: "startDate",
                    label: "Início",
                    focus: true,
                },
                {
                    type: "date",
                    field: "endDate",
                    label: "Fim",
                }
            ],
        ]
    }
];

