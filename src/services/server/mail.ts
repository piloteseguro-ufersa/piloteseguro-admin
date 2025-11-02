import MailConfigs from '@/config/mail'

const nodemailer = require('nodemailer')

interface Attachment {
  filename: string
  path?: string
  content?: Buffer
  encoding?: string
  contentType?: string
}

class Mail {
  constructor(
    public to?: string,
    public subject?: string,
    public message?: string,
    public attachments?: Attachment[]
  ) {}

  sendMail() {
    let mailOptions = {
      from: MailConfigs.user,
      to: this.to,
      subject: this.subject,
      html: this.message,
      attachments: this.attachments
    }

    const transporter = nodemailer.createTransport({
      host: MailConfigs.host,
      port: MailConfigs.port,
      secure: false,
      auth: {
        user: MailConfigs.user,
        pass: MailConfigs.password
      },
      tls: { rejectUnauthorized: false }
    })

    transporter.sendMail(mailOptions, function (error: Error) {
      if (error) {
        return error
      } else {
        return 'E-mail enviado com sucesso!'
      }
    })
    mailOptions.attachments = undefined
    this.attachments = undefined
  }
}

export default new Mail()
