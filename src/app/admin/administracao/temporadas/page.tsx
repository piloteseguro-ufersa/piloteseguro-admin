import {getAllSeasons} from "@/services/server/season";
import { DataTable } from '@/components/client/data-table'
import { PageContent } from '@/components/server/page-content'
import { columns } from './columns'

export default async function SeasonsPage(){
    
    const seasons = await getAllSeasons();
    
    return (
        <PageContent title="Temporadas">
            <DataTable columns={columns} data={seasons} />
        </PageContent>
    )
}