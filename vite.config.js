import fs from 'node:fs'
import path from 'node:path'
// Sends audio as plain base64 text from a URL with no file extension,
// so download managers such as IDM leave it alone.
const root = path.resolve('public/audio')
const serve = server => { server.middlewares.use('/__snd', (req, res) => {
  const k = new URL(req.url, 'http://x').searchParams.get('k') || ''
  const file = path.resolve(root, Buffer.from(k, 'base64url').toString())
  if (!file.startsWith(root + path.sep) || !fs.existsSync(file)) { res.statusCode = 404; return res.end() }
  res.setHeader('Content-Type', 'text/plain'); res.setHeader('Cache-Control', 'no-store')
  res.end(fs.readFileSync(file).toString('base64'))
}) }
export default { plugins: [{ name: 'quiet-audio', configureServer: serve, configurePreviewServer: serve }] }
