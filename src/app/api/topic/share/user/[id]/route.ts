import {getServerSession} from "next-auth/next";
import {authOptions} from "@/lib/auth";
import {NextResponse} from "next/server";
import {getSharedTopicsByUserId} from "@/services/server/topic";

export async function GET(request: Request,
                          { params }: { params: { id: string } } ){
    
    const session = await getServerSession(authOptions);
    if (!session) {
        return NextResponse.json(
            { message: 'Usuário não autenticado!' },
            { status: 401 },
        );
    }

    const { user } = session;
    const { id: userId } = params;

    if(!(user.role.code === 'admin'))
        return NextResponse.json(
            { message: 'Usuário proibido de realizar a ação!' },
            { status: 403 },
        );
    
    const response = await getSharedTopicsByUserId(userId);

    return NextResponse.json({ response });
}