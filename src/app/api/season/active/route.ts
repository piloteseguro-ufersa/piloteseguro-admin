import {getAllActiveSeasons} from "@/services/server/season";
import {getServerSession} from "next-auth/next";
import {authOptions} from "@/lib/auth";
import {NextResponse} from "next/server";

export async function GET(request: Request) {
    const session = await getServerSession(authOptions);

    if(!session) {
        return NextResponse.json(
            { message: 'Usuário não autenticado!'},
            { status: 401 }
        )
    }
    
    const activeSeasons = await getAllActiveSeasons();

    return new Response(JSON.stringify({ activeSeasons }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
    });
}