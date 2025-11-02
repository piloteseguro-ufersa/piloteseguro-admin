import {getServerSession} from "next-auth/next";
import {authOptions} from "@/lib/auth";
import {NextResponse} from "next/server";
import {createSeason, getAllSeasons} from "@/services/server/season";


export async function POST(request: Request) {
    const session = await getServerSession(authOptions);
    
    if(!session) {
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
    const requiredFields = ['courseId', 'startDate', 'endDate'];
    const missingFields = requiredFields.filter(field => !(field in body));

    if(missingFields.length > 0)
        return new Response(JSON.stringify({ error: `Campo obrigatório não informados: ${missingFields}` }), {
            status: 400,
            headers: { "Content-Type": "application/json" },
        });

    const season = await createSeason(body);

    return NextResponse.json({ season }, { status: 201 });
}

export async function GET(request: Request) {

    const session = await getServerSession(authOptions);

    if(!session) {
        return NextResponse.json(
            { message: 'Usuário não autenticado!'},
            { status: 401 }
        )
    }
    
    const seasons = await getAllSeasons();
    
    return new Response(JSON.stringify({ seasons }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
    });
}