'use client';

import {ColumnDef} from "@tanstack/react-table";
import {SeasonAward, SeasonResultMotoboyFrozen, User} from "@prisma/client";
import {formatDate} from "@/lib/utils";
import {usePathname, useRouter} from "next/navigation";
import React from "react";
import {Button} from "@/components/client/ui/button";
import IconListOl from "@/components/icons/list";
import {givePrize} from "@/services/server/seasonAward";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent, AlertDialogDescription, AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger
} from "@/components/client/ui/alert-dialog";
import {toast} from "@/components/client/ui/use-toast";
import MedalIcon from "@/components/icons/medal";


export const columns: ColumnDef<SeasonResultMotoboyFrozen & {user: User & { seasonAwards: SeasonAward[] }}>[] = [

    {
        header: "Posição",
        accessorKey: "position",
        enableGlobalFilter: false,
    },
    {
        header: "Motoboy",
        accessorKey: "user.person.name",
        enableGlobalFilter: true,
    },
    {
        header: "Cidade",
        accessorKey: "seasonResultFrozen.city.name",
        enableGlobalFilter: true,
    },
    {
        header: "Pontos",
        accessorKey: "score",
        enableGlobalFilter: false,
    },
    {
        header: "Data de Geração",
        accessorFn: (row) => formatDate(`${row.createdAt}`),
        enableGlobalFilter: false,
    },
    {
      header: "Prêmio Entregue",
      accessorFn: (row) => row.user.seasonAwards?.length > 0 ? "Sim" : "Não",
    },
    {
        header: "Entregar Prêmios",
        id: "actions",
        cell: ({ row }) => <GivePrizeActions2 row={row} />,
        enableGlobalFilter: false,
    }
];


export const GivePrizeActions = ({ row }: { row: any }) => {
    const router = useRouter();
    const path = usePathname();

    return (
        <Button
            title="Entregar"
            variant={'tertiary'}
            size={'xs'}
            onClick={ async () => {
                await givePrize(row.original.user.id, row.original.seasonResultFrozen.season.id);
                router.refresh();
            }}
        >
            <IconListOl />
        </Button>
    );
};


export const GivePrizeActions2 = ({ row }: { row: any }) => {
    const router = useRouter();
    const path = usePathname();

    return row.original.user.seasonAwards?.length == 0 && ( <AlertDialog>
            <AlertDialogTrigger asChild>
                <Button
                    title="Entregar Prêmio"
                    variant={'outline'}
                    size={'xs'}
                    className="hover:text-lg"
                >
                    <IconListOl />
                </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>
                            Entrega de Prêmios
                    </AlertDialogTitle>
                    <AlertDialogDescription>
                        Tem certeza que deseja entregar o prêmio 
                        para o motoboy <strong>{row.original.user.person.name}</strong> 
                        na cidade <strong>{row.original.seasonResultFrozen.city.name}</strong>?
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel>Não</AlertDialogCancel>
                    <AlertDialogAction
                        title="Confirmar"
                        className="gap-1 bg-green-500 text-white hover:bg-green-600"
                        onClick={async () => {
                            await givePrize(row.original.user.id, row.original.seasonResultFrozen.season.id)
                                .then((response) => {
                                    if (response) toast(response)
                                    router.refresh()
                                })
                                .catch((reason) => {
                                    toast({ title: reason.message, variant: 'destructive' })
                                })
                        }}
                    >
                        <p>Sim</p>
                        <MedalIcon />
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
};