import {
  Body,
  Container,
  Html,
  Section,
  Text,
  Img,
  Hr
} from '@react-email/components'
import * as React from 'react'

const logoUrl =
  'https://piloteseguro-prod.s3.amazonaws.com/assets/logo-light.png'
interface ConfirmationProps {
  confirmated: boolean
  message: string
}

export default function Confirmation({
  confirmated = true,
  message = ''
}: ConfirmationProps) {
  return (
    <Html>
      <Body style={main}>
        <Container style={container}>
          <Section>
            <Img src={logoUrl} alt="Logo Pilote Seguro" style={logo} />
          </Section>
          <Section style={content}>
            {confirmated ? (
              <>
                <Text style={heading}>Seu e-mail foi validado!</Text>
                <Hr />
                <Text style={paragraph}>
                  Volte agora ao aplicativo Pilote Seguro e faça o seu login!
                </Text>
              </>
            ) : (
              <>
                <Text style={heading}>
                  Não foi possível confirmar o cadastro
                </Text>
                <Hr />
                <Text style={paragraphBold}>
                  Infelizmente não foi possível confirmar o seu cadastro
                </Text>
                <Text style={paragraph}>
                  Acesse o aplicativo Pilote Seguro, e clique no botão: Reenviar
                  Email de confirmação.
                </Text>
              </>
            )}
            ,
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
  height: 642,
  margin: 'auto'
}

const container = {
  textAlign: 'center' as const
}

const content = {
  padding: '25px',
  backgroundColor: '#FFFFFF',
  textAlign: 'center' as const,
  width: 472,
  borderRadius: '5px'
}

const heading = {
  fontSize: '25px',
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
