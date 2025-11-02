import {getDriverUserLevel} from "@/services/server/usuarios";
import {getServerSession} from "next-auth/next";
import {authOptions} from "@/lib/auth";
import { NextResponse } from "next/server";


export async function GET(){
    const session = await getServerSession(authOptions);
    
    if(!session){
        return NextResponse.json(
            { message: 'Usuário não autenticado'},
            { status: 401 });
    }
    const { user } = session;
    
    const driverLevel = await getDriverUserLevel(user.id);
    
    return NextResponse.json(driverLevel);
}