const jwt = require('jsonwebtoken')

const jwtSecret = process.env.NEXTAUTH_SECRET

export function generateToken(userId: string) {
  return jwt.sign({ userId }, jwtSecret, { expiresIn: '1h' })
}

export function verifyToken(token: string | null) {
  let decoded
  try {
    decoded = jwt.verify(token, jwtSecret)
  } catch (err) {
    return err
  }
  return decoded
}
