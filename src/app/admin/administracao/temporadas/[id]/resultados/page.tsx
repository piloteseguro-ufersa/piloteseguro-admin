import {getSeasonResultsFrozen} from "@/services/server/season";
import {PageContent} from "@/components/server/page-content";
import {DataTable} from "@/components/client/data-table";
import {columns} from "./columns";

export default async function SeasonResultsFrozenPage({
  params: { id }
}: {
  params: { id: string }
}) {
    const seasonResultsFrozen = await getSeasonResultsFrozen();
    if (!seasonResultsFrozen) return <></>;
    
  return (
      <PageContent title="Resultados da Temporada" description="">
          <DataTable columns={columns} data={seasonResultsFrozen} />
      </PageContent>
  );
}