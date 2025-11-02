import {PageContent} from "@/components/server/page-content";
import {DataTable} from "@/components/client/data-table";
import { columns } from './columns'
import {getResultsMotoboysBySeasonResultId} from "@/services/server/season";


export default async function SeasonResultsMotoboyFrozenPage({
params: { seasonFrozenId }
}: {
    params: { seasonFrozenId: string }
}) {
    
    const seasonResultMotoboyFrozen = await getResultsMotoboysBySeasonResultId(seasonFrozenId);
    if (!seasonResultMotoboyFrozen) return <></>;
    
    return (
        <PageContent title="Resultados dos Motoboys da Temporada Congelada" description="">
            <DataTable columns={columns} data={seasonResultMotoboyFrozen} />
        </PageContent>
    );
    
}