import { getModulesByCourse } from '@/services/server/module'
import { NextResponse } from 'next/server'

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const { id } = params

  const modules = await getModulesByCourse(id)
  if (modules && modules.length > 0)
    return NextResponse.json({
      modules
    })
  else
    return NextResponse.json(
      {
        message: 'Nenhum módulo encontrado nesse curso'
      },
      { status: 404 }
    )
}
