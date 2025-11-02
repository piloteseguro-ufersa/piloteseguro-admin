'use client'
import {addFields, addFieldsSection, seasonValidation} from "../columns";
import {PageContent} from "@/components/server/page-content";
import {CreateForm} from "@/components/client/forms/create-form";
import {createSeason} from "@/services/server/season";

export default function TemporadaAddPage(){
    return (
        <PageContent title="Nova Temporada" description="">
            <CreateForm
                //fields={addFields}    
                validation={seasonValidation}
                createHandler={createSeason}
                sections={addFieldsSection}
            ></CreateForm>
        </PageContent>
    )
}