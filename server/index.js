// Minimal dependency-free API for consultation requests.
// Stores submissions as JSON in DATA_DIR (a compose volume), so nothing is lost
// between dev-server restarts.
import { createServer } from 'node:http'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { randomUUID } from 'node:crypto'
import { join } from 'node:path'

const PORT = Number(process.env.PORT || 4000)
const DATA_DIR = process.env.DATA_DIR || join(process.cwd(), '.data')
const DATA_FILE = join(DATA_DIR, 'consultations.json')
const MAX_BODY = 20 * 1024

const PROJECT_TYPES = new Set([
  'ساختمانی',
  'صنعتی',
  'نمای ساختمان',
  'زیر سقف و بتن‌ریزی',
  'سایر',
])

function json(res, status, payload) {
  const body = JSON.stringify(payload)
  res.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'content-length': Buffer.byteLength(body),
    'cache-control': 'no-store',
  })
  res.end(body)
}

async function readStore() {
  try {
    return JSON.parse(await readFile(DATA_FILE, 'utf8'))
  } catch {
    return []
  }
}

async function saveStore(items) {
  await mkdir(DATA_DIR, { recursive: true })
  await writeFile(DATA_FILE, JSON.stringify(items, null, 2), 'utf8')
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0
    const chunks = []
    req.on('data', (chunk) => {
      size += chunk.length
      if (size > MAX_BODY) {
        reject(new Error('too-large'))
        req.destroy()
        return
      }
      chunks.push(chunk)
    })
    req.on('end', () => {
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}'))
      } catch {
        reject(new Error('invalid-json'))
      }
    })
    req.on('error', reject)
  })
}

function normalizePhone(value) {
  const map = { '۰': '0', '۱': '1', '۲': '2', '۳': '3', '۴': '4', '۵': '5', '۶': '6', '۷': '7', '۸': '8', '۹': '9' }
  return String(value || '')
    .replace(/[۰-۹]/g, (d) => map[d])
    .replace(/[\s()-]/g, '')
}

function validate(payload) {
  const errors = {}
  const name = String(payload.name || '').trim()
  const phone = normalizePhone(payload.phone)
  const projectType = String(payload.projectType || '').trim()
  const message = String(payload.message || '').trim()

  if (name.length < 3) errors.name = 'نام را کامل وارد کنید.'
  if (!/^0?9\d{9}$/.test(phone)) errors.phone = 'شماره موبایل معتبر وارد کنید.'
  if (!PROJECT_TYPES.has(projectType)) errors.projectType = 'نوع پروژه را انتخاب کنید.'
  if (message.length > 1200) errors.message = 'توضیحات بیش از حد طولانی است.'

  return {
    errors,
    value: { name, phone, projectType, message },
  }
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`)

  if (url.pathname === '/api/health' && req.method === 'GET') {
    return json(res, 200, { ok: true })
  }

  if (url.pathname === '/api/consultations' && req.method === 'POST') {
    let payload
    try {
      payload = await readBody(req)
    } catch (error) {
      const tooLarge = error.message === 'too-large'
      return json(res, tooLarge ? 413 : 400, {
        ok: false,
        message: tooLarge ? 'حجم درخواست بیش از حد مجاز است.' : 'داده ارسالی معتبر نیست.',
      })
    }

    const { errors, value } = validate(payload)
    if (Object.keys(errors).length > 0) {
      return json(res, 422, { ok: false, errors })
    }

    const items = await readStore()
    const record = { id: randomUUID(), ...value, createdAt: new Date().toISOString() }
    items.push(record)
    await saveStore(items)

    return json(res, 201, { ok: true, id: record.id })
  }

  json(res, 404, { ok: false, message: 'not-found' })
})

server.listen(PORT, '0.0.0.0', () => {
  console.log(`consultation api listening on :${PORT}`)
})
