import {PageContent} from "@/components/server/page-content";
import {EditForm} from "@/components/client/forms/edit-form";
import {getWeekChallengesById, updateWeeklyChallenge} from "@/services/server/challenge";
import {addFields, weekChallengeValidation} from "@/app/admin/administracao/desafios-semanais/columns";


export default async function WeeklyChallengeEditPage({ params: { id } }: { params: { id: string } }) {
  
    const weeklyChallenge = await getWeekChallengesById(id);
    if (!weeklyChallenge) return <></>
    
    return (
    <PageContent title="Editar Temporada" description="">
      <EditForm
        data={weeklyChallenge}  
        validation={weekChallengeValidation}
        updateHandler={updateWeeklyChallenge}
        fields={addFields}
      ></EditForm>
    </PageContent>
  )
}