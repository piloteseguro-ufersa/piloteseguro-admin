import {createSeasonResultsFrozen, updateSeason} from "@/services/server/season";
import {PageContent} from "@/components/server/page-content";
import {EditForm} from "@/components/client/forms/edit-form";
import {
    addSeasonResultsFields,
    seasonResultValidation
} from "@/app/admin/administracao/temporadas/[id]/resultados/adicionar/columns";


export default async function CriarResultadoTemporada({ params: { id } }: { params: { id: string } }) {

    return (
        <PageContent title="Gerar Colocação da Temporada" description="">
            <EditForm
                data={{seasonId: id}}
                validation={seasonResultValidation}
                updateHandler={createSeasonResultsFrozen}
                fields={addSeasonResultsFields}
            ></EditForm>
        </PageContent>
    )
}