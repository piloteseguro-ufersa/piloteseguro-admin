import {getServerSession} from "next-auth/next";
import {authOptions} from "@/lib/auth";
import {NextResponse} from "next/server";
import {getActiveSeasonByCourse} from "@/services/server/season";

export async function GET(request: Request, { params }: { params: { id: string }}) {
    const session = await getServerSession(authOptions);

    if(!session) {
        return NextResponse.json(
            { message: 'Usuário não autenticado!'},
            { status: 401 }
        )
    }

    const { id } = params;
    
    const activeSeasons = await getActiveSeasonByCourse(id);

    return new Response(JSON.stringify({ activeSeasons }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
    });
}