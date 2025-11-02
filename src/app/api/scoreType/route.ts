import {getServerSession} from "next-auth/next";
import {authOptions} from "@/lib/auth";
import {NextResponse} from "next/server";
import {createScoreType, getAllScoreTypes, updateScoreType} from "@/services/server/score";


export async function POST(request: Request){

    const session = await getServerSession(authOptions);

    if (!session) {
        return NextResponse.json(
            { message: 'Usuário não autenticado!'},
            { status: 401 }
        )
    }

    const { user } = session;

    if(!(user.role.code === 'admin'))
        return NextResponse.json(
            { message: 'Usuário proibido de realizar a ação!' },
            { status: 403 },
        );
    
    const contentLength = request.headers.get('content-length');

    if (!contentLength || parseInt(contentLength) === 0) {
        return new Response(JSON.stringify({ error: "Corpo da requisição está vazio" }), {
            status: 400,
            headers: { "Content-Type": "application/json" },
        });
    }

    const body = await request.json();
    const requiredFields = ['name', 'score'];
    const missingFields = requiredFields.filter(field => !(field in body));

    if(missingFields.length > 0)
        return new Response(JSON.stringify({ error: `Campo obrigatório não informados: ${missingFields}` }), {
            status: 400,
            headers: { "Content-Type": "application/json" },
        });
    
    const scoreType = await createScoreType({...body, createdById: user.id});
    
    return NextResponse.json({ scoreType }, { status: 201 });
}


export async function GET(request: Request){
    const scoreTypes = await getAllScoreTypes();

    return new Response(JSON.stringify({ scoreTypes }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
    });
}

export async function PUT(request: Request){
    const session = await getServerSession(authOptions);

    if (!session) {
        return NextResponse.json(
            { message: 'Usuário não autenticado!'},
            { status: 401 }
        )
    }

    const { user } = session;

    if(!(user.role.code === 'admin'))
        return NextResponse.json(
            { message: 'Usuário proibido de realizar a ação!' },
            { status: 403 },
        );

    const contentLength = request.headers.get('content-length');

    if (!contentLength || parseInt(contentLength) === 0) {
        return new Response(JSON.stringify({ error: "Corpo da requisição está vazio" }), {
            status: 400,
            headers: { "Content-Type": "application/json" },
        });
    }

    const body = await request.json();
    const requiredFields = ['name', 'score', 'id'];
    const missingFields = requiredFields.filter(field => !(field in body));

    if(missingFields.length > 0)
        return new Response(JSON.stringify({ error: `Campo obrigatório não informados: ${missingFields}` }), {
            status: 400,
            headers: { "Content-Type": "application/json" },
        });

    await updateScoreType(body.id, {...body, updatedById: user.id});

    return NextResponse.json({ message: 'Registro Atualizado com Sucesso' }, { status: 200 });
}