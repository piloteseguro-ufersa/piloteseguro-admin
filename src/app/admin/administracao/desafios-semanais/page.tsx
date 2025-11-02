import { DataTable } from '@/components/client/data-table'
import { PageContent } from '@/components/server/page-content'
import { columns } from './columns'
import { getWeekChallengesByDate} from "@/services/server/challenge";

export default async function WeeklyChallengePage(){
    
    const weeklyChallenges = await getWeekChallengesByDate("2024-01-01");
    
    return (
        <PageContent title="Período dos Desafios Semanais">
            <DataTable columns={columns} data={weeklyChallenges} />
        </PageContent>
    )
}