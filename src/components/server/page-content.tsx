import { BreadCrumbs } from './bread-crumbs'
import { PageHeader } from './page-header'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader
} from '@/components/client/ui/card'

interface PageContentProps {
  title: string
  description?: string
  footer?: string
}

function PageContent({
  className,
  children,
  title,
  description,
  footer,
  ...props
}: PageContentProps & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className="mt-[-12px] flex flex-1 flex-col space-y-2">
      <div className="flex items-end justify-between">
        <BreadCrumbs />
      </div>
      <Card className={'flex flex-col shadow-md'}>
        <CardHeader className="p-4 pb-0 md:px-6 ">
          <PageHeader>{title}</PageHeader>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent className="px-4 py-2 pb-4 md:px-6">{children}</CardContent>
        {footer && <CardFooter></CardFooter>}
      </Card>
    </div>
  )
}

export { PageContent }
