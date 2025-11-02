import {getServerSession} from "next-auth/next";
import {authOptions} from "@/lib/auth";
import {NextResponse} from "next/server";
import {getScoresByUserIdBySeason} from "@/services/server/score";

export async function GET(request: Request, { params }: { params: { id: string }}) {
    const session = await getServerSession(authOptions);

    if(!session) {
        return NextResponse.json(
            { message: 'Usuário não autenticado!'},
            { status: 401 }
        )
    }

    const { id } = params; //seasonId
    const { user } = session;

    if(!(user.role.code === 'user'))
        return NextResponse.json(
            { message: 'Usuário proibido de realizar a ação!' },
            { status: 403 },
        );
    
    const scores = await getScoresByUserIdBySeason(user.id, id);

    return NextResponse.json({ scores }, { status: 201 });
}