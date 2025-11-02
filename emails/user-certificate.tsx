import {
  Body,
  Column,
  Container,
  Html,
  Img,
  Row,
  Section,
  Text
} from '@react-email/components'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'

const newBkgUrl = 'https://piloteseguro-prod.s3.amazonaws.com/assets/bg.png'

const brasilLogo =
  'https://piloteseguro-prod.s3.amazonaws.com/assets/logo_brasil.png'

const brasilLogo2 =
  'https://piloteseguro-prod.s3.amazonaws.com/assets/logo_brasil_2.png'

const piloteLogo =
  'https://piloteseguro-prod.s3.amazonaws.com/assets/logo_pilote.png'

const ufersaLogo =
  'https://piloteseguro-prod.s3.amazonaws.com/assets/logo_ufersa.png'

const footer = 'https://piloteseguro-prod.s3.amazonaws.com/assets/footer.png'

const assinatura_pilote = 'https://i.imgur.com/YYLjqsL.png'

const assinatura_ufersa = 'https://i.imgur.com/BEaQqo4.png'

interface UserCertificateProps {
  name: string
  cpf?: string
  validationCode?: string
}

export default function UserCertificate({
  name = 'Full Name',
  cpf = 'XXX.XXX.XXX-XX',
  validationCode = 'XXXXXXXXXX'
}: UserCertificateProps) {
  const nameUppercase = name.toUpperCase()
  return (
    <Html title="Certificado de Conclusão">
      <Body style={main}>
        <Container style={container}>
          <Section style={{ width: 1108 }}>
            <Row style={{ marginBottom: '10px' }}>
              <Column style={{ width: '50px', height: '775px' }}>
                <Row
                  style={{
                    width: '50px',
                    height: '383px',
                    marginBottom: 10,
                    backgroundColor: '#FBBC04'
                  }}
                >
                  {''}
                </Row>
                <Row
                  style={{
                    width: '50px',
                    height: '383px',
                    backgroundColor: '#000000'
                  }}
                >
                  {''}
                </Row>
              </Column>

              <Column
                style={{
                  width: '900px',
                  backgroundImage: `url(${newBkgUrl})`,
                  backgroundRepeat: 'no-repeat',
                  backgroundSize: 'contain',
                  backgroundPosition: 'center',
                  textAlign: 'center' as const,
                  padding: 10
                }}
              >
                <Row style={{ height: 180 }}>
                  <Column style={{ padding: 10 }}>
                    <Row>
                      <Column style={{ width: 180 }}>
                        <Img
                          alt="Logo Brasil"
                          width={150}
                          height={150}
                          src={brasilLogo}
                        />
                      </Column>
                      <Column style={{ textAlign: 'left' }}>
                        <Text
                          style={{
                            fontSize: '18px',
                            color: '#484848',
                            margin: 0
                          }}
                        >
                          República Federativa do Brasil
                        </Text>
                        <Text
                          style={{
                            fontSize: '18px',
                            color: '#484848',
                            margin: 0
                          }}
                        >
                          Ministério da Educação
                        </Text>
                        <Text
                          style={{
                            fontSize: '18px',
                            color: '#484848',
                            margin: 0
                          }}
                        >
                          Universidade Federal Rural do Semi-Árido
                        </Text>
                      </Column>
                      <Column style={{ width: 150 }}>
                        <Img
                          alt="Logo Brasil"
                          width={150}
                          height={150}
                          src={brasilLogo2}
                        />
                      </Column>
                    </Row>
                  </Column>
                </Row>

                <Row style={{ height: 300, textAlign: 'center' }}>
                  <Column>
                    <Text
                      style={{
                        fontSize: '42px',
                        marginBottom: 18,
                        fontWeight: 600
                      }}
                    >
                      CERTIFICADO
                    </Text>
                    <Text
                      style={{
                        fontSize: '18px',
                        color: '#484848',
                        marginBottom: 18
                      }}
                    >
                      Certificamos que
                    </Text>
                    <Text
                      style={{
                        fontSize: '42px',
                        marginBottom: 18,
                        fontWeight: 400
                      }}
                    >
                      {nameUppercase}
                    </Text>
                    <Text
                      style={{
                        fontSize: '18px',
                        color: '#484848',
                        marginBottom: 50
                      }}
                    >
                      CPF: {cpf}, realizou o curso de extensão em Curso de
                      Aperfeiçoamento para Pilotos - Pilote Seguro promovido
                      pela Universidade Federal Rural do Semi-Árido (UFERSA).
                    </Text>
                    <Text
                      style={{ fontSize: '18px', color: '#484848', margin: 0 }}
                    >
                      MOSSORÓ/RN,{' '}
                      {format(new Date(), "dd 'de' MMMM 'de' yyyy", {
                        locale: ptBR
                      }).toString()}
                      .
                    </Text>
                  </Column>
                </Row>
                <Row style={{ height: 120 }}>
                  <Column style={{ width: 400 }}>
                    <Img
                      style={{ paddingLeft: 200 }}
                      alt="Logo Brasil"
                      width={100}
                      height={50}
                      src={assinatura_pilote}
                    />
                    <Text
                      style={{ fontSize: '18px', fontWeight: 600, margin: 0 }}
                    >
                      José Anízio Rocha de Araújo
                    </Text>
                    <Text
                      style={{ fontSize: '18px', color: '#484848', margin: 0 }}
                    >
                      Coordenador do Pilote Seguro
                    </Text>
                  </Column>
                  <Column style={{ width: 400 }}>
                    <Img
                      style={{ paddingLeft: 210 }}
                      alt="Logo Brasil"
                      width={100}
                      height={50}
                      src={assinatura_ufersa}
                    />
                    <Text
                      style={{ fontSize: '18px', fontWeight: 600, margin: 0 }}
                    >
                      Vania Christina Nascimento Porto
                    </Text>
                    <Text
                      style={{ fontSize: '18px', color: '#484848', margin: 0 }}
                    >
                      Pró-Reitora de Extensão e Cultura
                    </Text>
                  </Column>
                </Row>

                <Row style={{ height: 150 }}>
                  <Column style={{ width: 200, paddingLeft: 140 }}>
                    <Img
                      alt="Logo Brasil"
                      width={200}
                      height={80}
                      src={piloteLogo}
                    />
                  </Column>

                  <Column style={{ width: 200, paddingLeft: 190 }}>
                    <Img
                      alt="Logo Brasil"
                      width={200}
                      height={50}
                      src={ufersaLogo}
                    />
                  </Column>
                </Row>
              </Column>

              <Column style={{ width: '50px', height: '775px' }}>
                <Row
                  style={{
                    width: '50px',
                    height: '383px',
                    marginBottom: 10,
                    backgroundColor: '#000000'
                  }}
                >
                  {''}
                </Row>
                <Row
                  style={{
                    width: '50px',
                    height: '383px',
                    backgroundColor: '#FBBC04'
                  }}
                >
                  {''}
                </Row>
              </Column>
            </Row>
          </Section>

          <Section style={{ width: 1108, height: 790 }}>
            <Row style={{ height: 650 }}>
              <Column>
                <Row style={{ height: 170 }}>
                  <Column
                    style={{ width: 550, paddingLeft: 50, textAlign: 'left' }}
                  >
                    <Text
                      style={{
                        fontSize: '40px',
                        marginBottom: 10,
                        fontWeight: 600
                      }}
                    >
                      Conteúdo Programático
                    </Text>
                    <Text
                      style={{ fontSize: '22px', color: '#484848', margin: 3 }}
                    >
                      Curso Pilote Seguro | Carga Horária: 20 horas
                    </Text>
                  </Column>
                  <Column>
                    <Img
                      alt="Logo Brasil"
                      width={200}
                      height={80}
                      src={piloteLogo}
                    />
                  </Column>
                  <Column>
                    <Img
                      alt="Logo Brasil"
                      width={200}
                      height={50}
                      src={ufersaLogo}
                    />
                  </Column>
                </Row>
                <Row style={{ height: 390, paddingLeft: 40, paddingRight: 40 }}>
                  <Column
                    style={{
                      borderRadius: 20,
                      backgroundColor: '#F7F7F7',
                      padding: 20
                    }}
                  >
                    <Row>
                      <Column>
                        <Row>
                          <Column>
                            <Text
                              style={{
                                fontSize: '16px',
                                margin: 0,
                                fontWeight: 600
                              }}
                            >
                              Módulo 1: Introdução ao Pilote Seguro - 3h
                            </Text>
                            <Text
                              style={{
                                fontSize: '12px',
                                margin: 0,
                                color: '#484848'
                              }}
                            >
                              - Equipamentos de segurança;
                            </Text>
                            <Text
                              style={{
                                fontSize: '12px',
                                margin: 0,
                                color: '#484848'
                              }}
                            >
                              - Tipos de motocicletas;
                            </Text>
                            <Text
                              style={{
                                fontSize: '12px',
                                margin: 0,
                                color: '#484848'
                              }}
                            >
                              - Características da motocicleta.
                            </Text>
                          </Column>
                        </Row>

                        <Row style={{ marginTop: 20 }}>
                          <Column>
                            <Text
                              style={{
                                fontSize: '16px',
                                margin: 0,
                                fontWeight: 600
                              }}
                            >
                              Módulo 2: Técnicas de frenagem - 2h
                            </Text>
                            <Text
                              style={{
                                fontSize: '12px',
                                margin: 0,
                                color: '#484848'
                              }}
                            >
                              - Frenagem eficiente;
                            </Text>
                            <Text
                              style={{
                                fontSize: '12px',
                                margin: 0,
                                color: '#484848'
                              }}
                            >
                              - Praticando os freios.
                            </Text>
                          </Column>
                        </Row>

                        <Row style={{ marginTop: 20 }}>
                          <Column>
                            <Text
                              style={{
                                fontSize: '16px',
                                margin: 0,
                                fontWeight: 600
                              }}
                            >
                              Módulo 3: Técnicas de pilotagem - 7h
                            </Text>
                            <Text
                              style={{
                                fontSize: '12px',
                                margin: 0,
                                color: '#484848'
                              }}
                            >
                              - Curvas e suas etapas;
                            </Text>
                            <Text
                              style={{
                                fontSize: '12px',
                                margin: 0,
                                color: '#484848'
                              }}
                            >
                              - Curvas e cuidados com a aderência;
                            </Text>
                            <Text
                              style={{
                                fontSize: '12px',
                                margin: 0,
                                color: '#484848'
                              }}
                            >
                              - Praticando curvas;
                            </Text>
                            <Text
                              style={{
                                fontSize: '12px',
                                margin: 0,
                                color: '#484848'
                              }}
                            >
                              - Pilotando com garupa;
                            </Text>
                          </Column>
                        </Row>
                      </Column>
                      <Column>
                        <Row>
                          <Column>
                            <Text
                              style={{
                                fontSize: '12px',
                                margin: 0,
                                color: '#484848'
                              }}
                            >
                              - Estratégia no trânsito;
                            </Text>
                            <Text
                              style={{
                                fontSize: '12px',
                                margin: 0,
                                color: '#484848'
                              }}
                            >
                              - Condições adversas fora da estrada;
                            </Text>
                            <Text
                              style={{
                                fontSize: '12px',
                                margin: 0,
                                color: '#484848'
                              }}
                            >
                              - Pilotando em grupo.
                            </Text>
                            <Text
                              style={{
                                fontSize: '16px',
                                margin: 0,
                                fontWeight: 600
                              }}
                            >
                              Módulo 4: Exercícios práticos - 4h
                            </Text>
                            <Text
                              style={{
                                fontSize: '12px',
                                margin: 0,
                                color: '#484848'
                              }}
                            >
                              - Praticando aceleração;
                            </Text>
                            <Text
                              style={{
                                fontSize: '12px',
                                margin: 0,
                                color: '#484848'
                              }}
                            >
                              - Domínio da frenagem em pista;
                            </Text>
                            <Text
                              style={{
                                fontSize: '12px',
                                margin: 0,
                                color: '#484848'
                              }}
                            >
                              - Curvas precisas em circuito fechado;
                            </Text>
                            <Text
                              style={{
                                fontSize: '12px',
                                margin: 0,
                                color: '#484848'
                              }}
                            >
                              - Análise de postura.
                            </Text>
                          </Column>
                        </Row>

                        <Row style={{ marginTop: 20 }}>
                          <Column>
                            <Text
                              style={{
                                fontSize: '16px',
                                margin: 0,
                                fontWeight: 600
                              }}
                            >
                              Módulo 5: Mecânica básica - 1h
                            </Text>
                            <Text
                              style={{
                                fontSize: '12px',
                                margin: 0,
                                color: '#484848'
                              }}
                            >
                              - Dicas de mecânica.
                            </Text>
                            <Text
                              style={{
                                fontSize: '16px',
                                margin: 0,
                                fontWeight: 600
                              }}
                            >
                              Módulo 6: Primeiros socorros - 3h
                            </Text>
                            <Text
                              style={{
                                fontSize: '12px',
                                margin: 0,
                                color: '#484848'
                              }}
                            >
                              - Cuidados com a vítima;
                            </Text>
                            <Text
                              style={{
                                fontSize: '12px',
                                margin: 0,
                                color: '#484848'
                              }}
                            >
                              - Sinais vitais parte 1;
                            </Text>
                            <Text
                              style={{
                                fontSize: '12px',
                                margin: 0,
                                color: '#484848'
                              }}
                            >
                              - Sinais vitais parte 2.
                            </Text>
                          </Column>
                        </Row>
                      </Column>
                    </Row>
                  </Column>
                </Row>
                <Row
                  style={{
                    height: 40,
                    paddingLeft: 40,
                    paddingRight: 40,
                    marginTop: 10,
                    marginBottom: 10
                  }}
                >
                  <Column
                    style={{
                      borderRadius: 20,
                      backgroundColor: '#F7F7F7',
                      paddingTop: 1,
                      paddingBottom: 1,
                      paddingLeft: 430
                    }}
                  >
                    <Img
                      alt="Logo Brasil"
                      width={200}
                      height={14}
                      src={footer}
                    />
                  </Column>
                </Row>

                <Row
                  style={{
                    height: 10,
                    paddingLeft: 40,
                    paddingRight: 40,
                    marginTop: 10,
                    marginBottom: 10
                  }}
                >
                  <Column style={{ textAlign: 'center' }}>
                    <Text style={{ margin: 0 }}>
                      Para validar este certificado, acesse a página abaixo
                      informando o código: {validationCode}
                    </Text>
                    <Text style={{ margin: 0 }}>
                      https://admin.piloteseguro.com.br/validar-certificado
                    </Text>
                  </Column>
                </Row>

                <Row
                  style={{
                    width: 1100,
                    height: 50,
                    backgroundColor: '#FBBC04'
                  }}
                >
                  {''}
                </Row>
              </Column>
            </Row>
          </Section>
        </Container>
      </Body>
    </Html>
  )
}

const main = {
  backgroundColor: '#FFFFFF',
  //padding: 2,
  width: 1000,
  height: 642
}

const container = {
  maxWidth: 1000,
  width: '100%'
}

const fullName = {
  fontSize: '32px',
  lineHeight: '1.3',
  fontWeight: '700'
}

const imgContainer = {
  textAlign: 'left' as const,
  width: 450
}

const content = {
  padding: '25px',
  backgroundColor: '#FFFFFF',
  textAlign: 'center' as const,
  width: 450,
  height: 396,
  borderRadius: '5px'
}

const assinatura = {
  margin: '0 auto'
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
