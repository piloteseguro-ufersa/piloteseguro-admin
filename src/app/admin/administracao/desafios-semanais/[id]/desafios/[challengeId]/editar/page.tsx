import {PageContent} from "@/components/server/page-content";
import {EditForm} from "@/components/client/forms/edit-form";
import {addDesafioFields, challengeValidation} from "@/app/admin/administracao/desafios-semanais/columns";
import {getChallengeById, updateChallenge} from "@/services/server/challenge";


export default async function EditarDesafio({ params: { challengeId } }: { params: { challengeId: string } }) {
    
    const challenge = await getChallengeById(challengeId);
    if (!challenge) return <></>
    
    return (
        <PageContent title="Editar Desafio" description="">
            <EditForm
                data={challenge}  
                validation={challengeValidation}
                updateHandler={updateChallenge}
                fields={addDesafioFields}
            ></EditForm>
        </PageContent>
    );
}