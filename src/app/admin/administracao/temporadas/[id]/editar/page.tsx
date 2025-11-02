import {PageContent} from "@/components/server/page-content";
import {getSeasonById, updateSeason} from "@/services/server/season";
import {addFields, addFieldsSection, seasonValidation} from "@/app/admin/administracao/temporadas/columns";
import {EditForm} from "@/components/client/forms/edit-form";


export default async function TemporadaEditPage({ params: { id } }: { params: { id: string } }) {
  
    const temporada = await getSeasonById(id);
    if (!temporada) return <></>
    
    return (
    <PageContent title="Editar Temporada" description="">
      <EditForm
        data={temporada}  
        validation={seasonValidation}
        updateHandler={updateSeason}
        fields={addFields}
      ></EditForm>
    </PageContent>
  )
}