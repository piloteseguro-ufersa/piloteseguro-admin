'use client';

import {createChallenge} from "@/services/server/challenge";
import {addDesafioFields, challengeValidation} from "@/app/admin/administracao/desafios-semanais/columns";
import {PageContent} from "@/components/server/page-content";
import {EditForm} from "@/components/client/forms/edit-form";


export default function AddDesafioPage({ params: { id } }: { params: { id: string } }) {
    
     return (
        <PageContent title="Adicionar Novo Desafio" description="">
            <EditForm
                data={{id}}
                fields={addDesafioFields}
                validation={challengeValidation}
                updateHandler={createChallenge}
            ></EditForm>
        </PageContent>
     )
}