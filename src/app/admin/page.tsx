import { PageContent } from '@/components/server/page-content'
import DashBoard from './components/dashboard'

export default async function HomePage() {
  return (
    <PageContent title="Dashboard">
      <DashBoard />
    </PageContent>
  )
}
