import { authOptions } from '@/lib/auth'
import { addAnswer} from '@/services/server/usuarios'
import { getServerSession } from 'next-auth/next'
import { NextResponse } from 'next/server'
import { createUserScore, getScoreTypeByName } from '@/services/server/score' 
import { getChoiceById } from '@/services/server/questionnaire'

export async function POST(request: Request) {
  const session = await getServerSession(authOptions)

  if (!session) {
    return NextResponse.json(
      {
        message: 'Usuário não autenticado!'
      },
      { status: 401 }
    )
  }
  const { user } = session

  // Verifica se o request tem corpo antes de tentar ler como JSON
  const contentLength = request.headers.get("content-length");
    
  if (!contentLength || parseInt(contentLength) === 0) {
    return new Response(JSON.stringify({ error: "Corpo da requisição está vazio" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const data = await request.json()

  if (!("choiceId" in data)) {
    return new Response(JSON.stringify({ error: "choiceId (id da escolha) é obrigatório" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const result = await addAnswer(user.id, data.choiceId)

  const choice = await getChoiceById(data.choiceId)

  if (choice && choice.isCorrect){
    const scoreType = await getScoreTypeByName('RESPONDER_QUESTAO_CORRETA')
        if (scoreType)
          await createUserScore({userId: user.id, scoreTypeId: scoreType.id})
  }

  return NextResponse.json({result})
}
