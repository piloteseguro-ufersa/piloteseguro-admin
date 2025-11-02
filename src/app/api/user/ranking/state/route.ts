import { authOptions } from "@/lib/auth";
import { getServerSession } from "next-auth";
import {NextResponse} from "next/server";
import {getStateRankingByUserId} from "@/services/server/score";


export async function GET () {
    const session = await getServerSession(authOptions);

    if(!session) {
        return NextResponse.json(
            { message: 'Usuário não autenticado!'},
            { status: 401 }
        )
    }

    const { user } = session;

    const stateRanking = await getStateRankingByUserId(user.id);
    return NextResponse.json({ stateRanking }, { status: 201 });

}