'use client'
import {addFields, weekChallengeValidation} from "../columns";
import {PageContent} from "@/components/server/page-content";
import {CreateForm} from "@/components/client/forms/create-form";
import {createWeeklyChallenge} from "@/services/server/challenge";

export default function DesafioSemanalAddPage(){
    return (
        <PageContent title="Novo Período de Desafio" description="">
            <CreateForm
                fields={addFields}    
                validation={weekChallengeValidation}
                createHandler={createWeeklyChallenge}
            ></CreateForm>
        </PageContent>
    )
}