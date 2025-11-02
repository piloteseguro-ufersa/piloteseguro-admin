import { authOptions } from "@/lib/auth";
import { getServerSession } from "next-auth";
import {NextResponse} from "next/server";
import {getCityRankingByUserId} from "@/services/server/score";


export async function GET () {
  const session = await getServerSession(authOptions);

  if(!session) {
    return NextResponse.json(
        { message: 'Usuário não autenticado!'},
        { status: 401 }
    )
  }

  const { user } = session;
  
  const cityRanking = await getCityRankingByUserId(user.id);
  return NextResponse.json({ cityRanking }, { status: 201 });
    
}