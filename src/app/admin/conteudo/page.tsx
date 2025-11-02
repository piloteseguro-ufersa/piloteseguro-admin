'use client'

import { CardLink } from '@/components/client/card-link'
import { PageContent } from '@/components/server/page-content'
import { contentMenu } from '@/components/server/sidebar'

export default function AdministracaoPage({
  params: { slug }
}: {
  params: { slug: string }
}) {
  return (
    <PageContent title="Conteúdo">
      <div className="grid grid-cols-3 gap-2 lg:grid-cols-4">
        {contentMenu.map(({ href, icon, title }, idx) => {
          return <CardLink key={idx} href={href} icon={icon} title={title} />
        })}
      </div>
    </PageContent>
  )
}
