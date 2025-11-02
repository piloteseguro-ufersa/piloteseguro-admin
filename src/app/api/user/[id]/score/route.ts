import {getServerSession} from "next-auth/next";
import {authOptions} from "@/lib/auth";
import {NextResponse} from "next/server";
import {createUserScore, getAllScoresByUserId, updateScoreType} from "@/services/server/score";


export async function POST(request: Request, { params }: { params: { id: string }}){
    const session = await getServerSession(authOptions);

    if (!session) {
        return NextResponse.json(
            { message: 'Usuário não autenticado!'},
            { status: 401 }
        )
    }

    const { id } = params;
    const { user } = session;
    if((user.role.code !== 'admin') && (user.id !== id))
        return NextResponse.json(
            { message: 'Usuário proibido de realizar a ação!' },
            { status: 403 },
        );

    const body = await request.json();
    const requiredFields = ['scoreTypeId'];
    const missingFields = requiredFields.filter(field => !(field in body));

    if(missingFields.length > 0)
        return new Response(JSON.stringify({ error: `Campo obrigatório não informados: ${missingFields}` }), {
            status: 400,
            headers: { "Content-Type": "application/json" },
        });

    const userScore = await createUserScore({...body, userId: id});

    return NextResponse.json({ userScore }, { status: 201 });
} 


export async function GET(request: Request, { params }: { params: { id: string }}){
    const session = await getServerSession(authOptions);

    if (!session) {
        return NextResponse.json(
            { message: 'Usuário não autenticado!'},
            { status: 401 }
        )
    }

    const { id } = params;
    const { user } = session;
    if((user.role.code !== 'admin') && (user.id !== id))
        return NextResponse.json(
            { message: 'Usuário proibido de realizar a ação!' },
            { status: 403 },
        );
    
    const userScores = await getAllScoresByUserId(id);
    
    return NextResponse.json({ userScores }, { status: 200 });
}