import { ValidateCertificateForm } from '@/components/client/forms/validate-certificate-form'
import { PublicHeader } from '@/components/server/public-header'

export default async function ValidarCertificadoPage() {
  return (
    <div className="relative flex min-h-screen flex-1 flex-col">
      <div className="flex h-screen flex-1 flex-col md:flex">
        <PublicHeader />
        <div className="flex h-screen items-center justify-center">
          <div className="rounded-lg border bg-white p-24">
            <ValidateCertificateForm callbackUrl="/" />
          </div>
        </div>
      </div>
    </div>
  )
}
