import {getSharedTopicByTopicId, getTopic} from "@/services/server/topic";
import {NextResponse} from "next/server";

export async function GET(request: Request,
                          { params }: { params: { id: string } }
) {
    const { id } = params

    if (id) {
        const shares = await getSharedTopicByTopicId(id)
        if (shares.length > 0)
            return NextResponse.json({
                shares
            })
        else
            return NextResponse.json(
                {
                    message: 'Nenhum Compartilhamento Encontrado para o Tópico Informado',
                },
                { status: 404 }
            )
    }

}