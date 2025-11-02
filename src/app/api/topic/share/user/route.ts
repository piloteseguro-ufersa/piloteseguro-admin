
import {getServerSession} from "next-auth/next";
import {authOptions} from "@/lib/auth";
import {NextResponse} from "next/server";
import {getSharedTopicsByUserId} from "@/services/server/topic";

export async function GET(request: Request){

    const session = await getServerSession(authOptions);
    if (!session) {
        return NextResponse.json(
            { message: 'Usuário não autenticado!' },
            { status: 401 },
        );
    }

    const { user } = session;
    const response = await getSharedTopicsByUserId(user.id);

    return NextResponse.json({ response });
}