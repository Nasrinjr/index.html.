import { createServer } from 'node:http'
import { promises as fs } from 'node:fs'
import path from 'node:path'
import { randomUUID } from 'node:crypto'

const PORT = Number(process.env.PORT || 8000)
const DATA_DIR = process.env.DATA_DIR || path.join(process.cwd(), 'data')
const MESSAGES_FILE = path.join(DATA_DIR, 'messages.json')
const MAX_BODY = 32 * 1024

const PERSIAN_DIGITS = '۰۱۲۳۴۵۶۷۸۹'
const ARABIC_DIGITS = '٠١٢٣٤٥٦٧٨٩'

function normalizeDigits(value) {
  return String(value).replace(/[۰-۹٠-٩]/g, (char) => {
    const persian = PERSIAN_DIGITS.indexOf(char)
    if (persian !== -1) return String(persian)
    return String(ARABIC_DIGITS.indexOf(char))
  })
}

function cleanText(value, maxLength) {
  return String(value ?? '')
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .trim()
    .slice(0, maxLength)
}

function validate(payload) {
  const errors = {}
  const name = cleanText(payload.name, 80)
  const phone = normalizeDigits(cleanText(payload.phone, 30)).replace(/[\s\-()]/g, '')
  const service = cleanText(payload.service, 80)
  const message = cleanText(payload.message, 2000)

  if (name.length < 3) errors.name = 'نام و نام خانوادگی را کامل وارد کنید.'
  if (!/^0\d{10}$/.test(phone)) errors.phone = 'شماره تماس معتبر وارد کنید.'

  return { errors, values: { name, phone, service, message } }
}

async function readMessages() {
  try {
    const raw = await fs.readFile(MESSAGES_FILE, 'utf8')
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch (error) {
    if (error.code === 'ENOENT') return []
    throw error
  }
}

async function appendMessage(entry) {
  await fs.mkdir(DATA_DIR, { recursive: true })
  const messages = await readMessages()
  messages.push(entry)
  const tempFile = `${MESSAGES_FILE}.${randomUUID()}.tmp`
  await fs.writeFile(tempFile, JSON.stringify(messages, null, 2), 'utf8')
  await fs.rename(tempFile, MESSAGES_FILE)
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0
    const chunks = []
    req.on('data', (chunk) => {
      size += chunk.length
      if (size > MAX_BODY) {
        reject(Object.assign(new Error('body too large'), { status: 413 }))
        req.destroy()
        return
      }
      chunks.push(chunk)
    })
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')))
    req.on('error', reject)
  })
}

function sendJson(res, status, body) {
  const payload = JSON.stringify(body)
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(payload),
    'Cache-Control': 'no-store',
  })
  res.end(payload)
}

// Simple in-memory throttle so the public form cannot be flooded.
const hits = new Map()
function allowRequest(ip) {
  const now = Date.now()
  const windowMs = 10 * 60 * 1000
  const record = hits.get(ip)
  if (!record || now - record.start > windowMs) {
    hits.set(ip, { start: now, count: 1 })
    return true
  }
  record.count += 1
  return record.count <= 20
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost')

  if (req.method === 'GET' && url.pathname === '/api/health') {
    sendJson(res, 200, { ok: true })
    return
  }

  if (req.method === 'POST' && url.pathname === '/api/contact') {
    const ip = req.socket.remoteAddress || 'unknown'
    if (!allowRequest(ip)) {
      sendJson(res, 429, { ok: false, message: 'تعداد درخواست‌ها زیاد است. کمی بعد دوباره تلاش کنید.' })
      return
    }

    let payload
    try {
      payload = JSON.parse(await readBody(req))
    } catch (error) {
      const status = error.status === 413 ? 413 : 400
      sendJson(res, status, { ok: false, message: 'درخواست نامعتبر است.' })
      return
    }

    const { errors, values } = validate(payload || {})
    if (Object.keys(errors).length > 0) {
      sendJson(res, 422, { ok: false, errors, message: 'اطلاعات واردشده کامل نیست.' })
      return
    }

    try {
      await appendMessage({
        id: randomUUID(),
        ...values,
        createdAt: new Date().toISOString(),
      })
      sendJson(res, 201, { ok: true })
    } catch (error) {
      console.error('Failed to store contact request', error)
      sendJson(res, 500, { ok: false, message: 'ثبت درخواست انجام نشد. لطفاً دوباره تلاش کنید.' })
    }
    return
  }

  sendJson(res, 404, { ok: false, message: 'Not found' })
})

server.listen(PORT, '0.0.0.0', () => {
  console.log(`contact api listening on ${PORT}`)
})
