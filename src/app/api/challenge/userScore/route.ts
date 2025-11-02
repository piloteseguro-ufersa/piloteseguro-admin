import {getServerSession} from "next-auth/next";
import {authOptions} from "@/lib/auth";
import {NextResponse} from "next/server";
import { confirmSeasonAward, getSeasonAwardById } from "@/services/server/seasonAward";
import { addChallengeUserScore } from "@/services/server/challenge";

export async function POST(request: Request){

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

    if (!data.challengeId) {
        return NextResponse.json(
          { error: "challengeId (id do desafio) é obrigatório" },
          { status: 400 }
        );
      }

    const userScore = await addChallengeUserScore(user.id, data.challengeId)
    
    return NextResponse.json(userScore);
}