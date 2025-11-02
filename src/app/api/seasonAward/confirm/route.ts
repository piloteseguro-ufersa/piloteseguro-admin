import {getServerSession} from "next-auth/next";
import {authOptions} from "@/lib/auth";
import {NextResponse} from "next/server";
import { confirmSeasonAward, getSeasonAwardById } from "@/services/server/seasonAward";

export async function PUT(request: Request){

    const session = await getServerSession(authOptions);

    if (!session) {
        return NextResponse.json(
            { message: 'Usuário não autenticado!'},
            { status: 401 }
        )
    }

    const { user } = session;
    
    const contentLength = request.headers.get('content-length');

    if (!contentLength || parseInt(contentLength) === 0) {
        return new Response(JSON.stringify({ error: "Corpo da requisição está vazio" }), {
            status: 400,
            headers: { "Content-Type": "application/json" },
        });
    }

    const data = await request.json();

    if (!data.seasonAwardId) {
        return NextResponse.json(
          { error: "seasonAwardId (id do premio temporada) é obrigatório" },
          { status: 400 }
        );
      }

    const seasonAward = await getSeasonAwardById(data.seasonAwardId)

    if (!seasonAward){
        return NextResponse.json(
            { error: "Premio da temporada não encontrado" },
            { status: 404 }
          );
    }

    const updatedSeasonAward = await confirmSeasonAward(seasonAward.id)
    
    
    return NextResponse.json(updatedSeasonAward);
}