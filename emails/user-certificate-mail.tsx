import {
  Body,
  Img,
  Container,
  Html,
  Section,
  Text,
  Link
} from '@react-email/components'
import * as React from 'react'

const logoUrl =
  'https://piloteseguro-prod.s3.amazonaws.com/assets/logo-light.png'

interface ConfirmationEmailProps {
  name: string
  url: string
}

export default function UserCertificateEmail({
  name = 'Full Name',
  url = 'Certificate url'
}: ConfirmationEmailProps) {
  return (
    <Html>
      <Body style={main}>
        <Container style={container}>
          <Section>
            <Img src={logoUrl} alt="Logo Pilote Seguro" style={logo} />
          </Section>
          <Section style={content}>
            <Text style={heading}>
              Olá <span style={fullName}>{name}!</span>
            </Text>
            <Text style={paragraph}>
              O seu certificado no Programa Pilote Seguro está pronto.
            </Text>
            <Text style={paragraph}>
              <Link style={link} href={url}>
                Clique aqui para baixar o seu certificado
              </Link>
            </Text>
            <Text style={paragraph}>Boa sorte!</Text>

            <Text style={smallText}>
              Caso você não tenha feito essa solicitação, por favor ignore este
              e-mail.
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  )
}

// Styles for the email template
const logo = {
  height: 94,
  margin: '0 auto',
  marginBottom: '16px'
}

const main = {
  textAlign: 'center' as const,
  backgroundColor: '#FFFFFF',
  padding: 10,
  width: 600,
  height: 642
}

const fullName = {
  fontSize: '32px',
  lineHeight: '1.3',
  fontWeight: '700',
  color: '#FE9313'
}

const container = {
  textAlign: 'center' as const
}

const content = {
  padding: '25px',
  backgroundColor: '#FFFFFF',
  textAlign: 'center' as const,
  width: 472,
  height: 396,
  borderRadius: '5px'
}

const heading = {
  fontSize: '32px',
  lineHeight: '1.3',
  fontWeight: '700',
  color: '#484848'
}

const paragraph = {
  fontSize: '16px',
  lineHeight: '1.4',
  color: '#484848'
}

const smallText = {
  fontSize: '12px',
  color: '#848484',
  fontWeight: 'bold'
}

const link = {
  textDecoration: 'none',
  color: '#FE9313',
  display: 'block',
  fontWeight: 'bold'
}
