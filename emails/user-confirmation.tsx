import {
  Body,
  Img,
  Container,
  Hr,
  Html,
  Link,
  Section,
  Text
} from '@react-email/components'
import * as React from 'react'

const baseUrl = process.env.NEXTAUTH_URL ? process.env.NEXTAUTH_URL : 'baseUrl'
const logoUrl =
  'https://piloteseguro-prod.s3.amazonaws.com/assets/logo-light.png'

interface ConfirmationEmailProps {
  name: string
  token: any
}

export default function ConfirmationEmail({
  name = 'Full Name',
  token = '<confirmation token>'
}: ConfirmationEmailProps) {
  const activationLink = `${baseUrl}/api/user/verify?token=${token}`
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
            <Hr />
            <Text style={paragraph}>
              Estamos muito felizes em ter você junto nessa jornada!
            </Text>
            <Text style={paragraph}>Sua conta está quase pronta.</Text>
            <Text style={paragraphBold}>
              Apenas clique no botão abaixo para ativar seu cadastro.
            </Text>

            <Link href={activationLink} style={activateButton}>
              Ativar Cadastro
            </Link>

            <Text style={smallText}>
              Caso o botão não funcione clique no link abaixo:
            </Text>
            <Link style={link} href={activationLink}>
              {activationLink}
            </Link>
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
  backgroundColor: '#F5F5F5',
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

/*const imgSection = {
  textAlign: 'center' as const,
  margin: '5px'
}*/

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

const paragraphBold = {
  ...paragraph,
  fontWeight: 'bold'
}

const activateButton = {
  backgroundColor: '#013052',
  border: 'none',
  color: '#ffffff',
  borderRadius: '5px',
  fontSize: '16px',
  textDecoration: 'none',
  display: 'inline-block',
  padding: '15px 35px',
  lineHeight: '100%',
  maxWidth: '100%'
}

const smallText = {
  fontSize: '12px',
  color: '#848484',
  fontWeight: 'bold'
}

const link = {
  textDecoration: 'none',
  fontSize: '12px',
  color: '#FE9313',
  display: 'block',
  fontWeight: 'bold'
}
