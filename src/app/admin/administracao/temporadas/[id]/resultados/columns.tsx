'use client'

import {ColumnDef} from "@tanstack/react-table";
import {City, SeasonResultFrozen} from "@prisma/client";
import {formatDate} from "@/lib/utils";
import IconMedal from "@/components/icons/medal";
import {endSeason, SeasonResultExists} from "@/services/server/season";
import {
    AlertDialog, AlertDialogAction, AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription, AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger
} from "@/components/client/ui/alert-dialog";
import { usePathname, useRouter } from 'next/navigation';
import React from "react";;
import { Button } from '@/components/client/ui/button';
import IconListOl from '@/components/icons/list';
import { Flex } from '@/components/client/flex';
import {DataTableActions} from "@/components/client/data-table-actions";

export const CellActions = ({ row }: { row: any }) => {
    const router = useRouter();
    const path = usePathname();
    const [open, setOpen] = React.useState(false);

    return (
            <Button
                title="Visualizar Posições"
                variant={'tertiary'}
                size={'xs'}
                onClick={() => {
                    router.push(`${path}/${row.original.id}/`);
                }}
            >
                <IconListOl />
            </Button>
    );
};


export const columns: ColumnDef<SeasonResultFrozen & { city: City, _count: { seasonResultsMotoboysFrozen: number } }>[] =
    [
        {
            header: "Cidade",
            accessorFn: (row) => {
                return row.city.name;
            }
        },
        {
            header: "Qtd. Participantes",
            accessorFn: (row) => {
                return row._count.seasonResultsMotoboysFrozen ?? 0;
            }
        },
        {
            header: "Gerado Em",
            accessorFn: (row) => {
                return formatDate(`${row.createdAt}`);
            }
        },
        {
            header: "Ações",
            id: "actions",
            cell: ({ row }) => <CellActions row={row} />
        }
    ]