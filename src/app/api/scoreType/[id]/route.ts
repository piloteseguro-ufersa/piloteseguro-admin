import {getAllScoreTypes, getScoreTypeById} from "@/services/server/score";
import {NextResponse} from "next/server";


export async function GET(request: Request, { params }: { params: { id: string }}){

    const { id } = params;
    

    const scoreType = await getScoreTypeById(Number(id));

    if(scoreType)
        return new Response(JSON.stringify({ scoreType }), {
            status: 200,
            headers: { "Content-Type": "application/json" },
        });
    
    return NextResponse.json({ message: 'Curso não encontrado'}, { status: 404 });
}