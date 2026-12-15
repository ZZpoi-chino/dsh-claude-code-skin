import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.dirname(fileURLToPath(import.meta.url))
const fontDir = path.join(root, 'assets', 'private', 'fonts')
const args = process.argv.slice(2)
const publicBuild = args.includes('--public')
  || process.env.CLAUDE_SKIN_PUBLIC === '1'
  || !fs.existsSync(fontDir)
const outIndex = args.indexOf('--out')
const outDir = outIndex !== -1 && args[outIndex + 1]
  ? path.resolve(root, args[outIndex + 1])
  : path.join(root, 'lib')
const readJson = file => JSON.parse(fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, ''))
const fallbackSpark = readJson(path.join(root, 'src', 'claude-spark-fallback.json'))
const privateSparkFile = path.join(root, 'assets', 'private', 'claude-spark.json')
const usingPrivateSpark = !publicBuild && fs.existsSync(privateSparkFile)
const spark = usingPrivateSpark
  ? readJson(privateSparkFile)
  : fallbackSpark
const privateProfileFile = path.join(root, 'assets', 'private', 'profile.json')
const privateProfile = !publicBuild && fs.existsSync(privateProfileFile)
  ? readJson(privateProfileFile)
  : {}
const profileName = typeof privateProfile.name === 'string' ? privateProfile.name.trim() : ''

// Optional private official Clawd sprite strips (local development build only;
// excluded from --public builds and ignored by Git).
const privateClawdDir = path.join(root, 'assets', 'private', 'clawd')
const PRIVATE_CLAWD_MANIFEST = {
  LAPTOP_IN: { file: 'laptop-in.png', w: 34, h: 23, frames: 13, ax: 0, ay: 7, fps: 12, mirror: true },
  LAPTOP: { file: 'laptop-loop.png', w: 34, h: 23, frames: 17, ax: 0, ay: 7, fps: 12, mirror: true },
  LAPTOP_OUT: { file: 'laptop-out.png', w: 34, h: 23, frames: 9, ax: 0, ay: 7, fps: 16, mirror: true },
  DESKTOP_IN: { file: 'desk-in.png', w: 36, h: 16, frames: 8, ax: 0, ay: 0, fps: 12, mirror: true },
  DESKTOP: { file: 'desk-loop.png', w: 36, h: 16, frames: 61, ax: 0, ay: 0, fps: 12, mirror: true },
  DESKTOP_OUT: { file: 'desk-out.png', w: 36, h: 16, frames: 12, ax: 0, ay: 0, fps: 16, mirror: true },
  HULA: { file: 'hula.png', w: 30, h: 16, frames: 54, ax: 3, ay: 0, fps: 12, mirror: false },
  IDLE_SWAY: { file: 'idle.png', w: 28, h: 17, frames: 45, ax: 2, ay: 1, fps: 12, mirror: false },
  IDLE_LOOK: { file: 'look-around.png', w: 24, h: 16, frames: 27, ax: 0, ay: 0, fps: 12, mirror: false },
  WAVE: { file: 'wave.png', w: 24, h: 21, frames: 14, ax: 0, ay: 5, fps: 12, mirror: false },
  INTERACT_JUMP: { file: 'hop.png', w: 24, h: 30, frames: 18, ax: 0, ay: 14, fps: 14, mirror: false },
}
let privateClawdStrips = null
if (!publicBuild && fs.existsSync(privateClawdDir)) {
  const loaded = {}
  for (const [clip, meta] of Object.entries(PRIVATE_CLAWD_MANIFEST)) {
    const filePath = path.join(privateClawdDir, meta.file)
    if (!fs.existsSync(filePath)) continue
    loaded[clip] = {
      w: meta.w,
      h: meta.h,
      frames: meta.frames,
      ax: meta.ax,
      ay: meta.ay,
      fps: meta.fps,
      mirror: meta.mirror,
      url: `data:image/png;base64,${fs.readFileSync(filePath).toString('base64')}`,
    }
  }
  if (Object.keys(loaded).length > 0) privateClawdStrips = loaded
}
if (!publicBuild && !fs.existsSync(privateSparkFile)) {
  console.warn('Claude Spark: assets/private/claude-spark.json is missing; using the public fallback mark.')
}

const fontFaces = [
  {
    family: 'Anthropic Sans',
    file: 'AnthropicSans-Roman-Variable.woff2',
    style: 'normal',
    weight: '300 800',
    features: '"dlig" 0, "ss01" 1, "ss02" 1',
  },
  {
    family: 'Anthropic Sans',
    file: 'AnthropicSans-Italic-Variable.woff2',
    style: 'italic',
    weight: '300 800',
    features: '"dlig" 0',
  },
  {
    family: 'Anthropic Sans Display',
    file: 'AnthropicSansMicro-Display-Variable.woff2',
    style: 'normal',
    weight: '300 800',
    features: '"dlig" 0, "ss01" 1, "ss02" 1',
  },
  {
    family: 'Anthropic Sans Micro',
    file: 'AnthropicSansMicro-Text-Variable.woff2',
    style: 'normal',
    weight: '300 800',
    features: '"dlig" 0, "ss01" 1, "ss02" 1',
  },
  {
    family: 'Anthropic Serif',
    file: 'AnthropicSerif-Roman-Variable.woff2',
    style: 'normal',
    weight: '300 800',
    features: '"dlig" 0',
  },
  {
    family: 'Anthropic Serif',
    file: 'AnthropicSerif-Italic-Variable.woff2',
    style: 'italic',
    weight: '300 800',
    features: '"dlig" 0',
  },
  {
    family: 'Anthropic Mono',
    file: 'AnthropicMono-Roman-Web.49b8b95c950b0bee.woff2',
    style: 'normal',
    weight: '400',
    features: '',
  },
]

function dataUri(file) {
  const full = path.join(fontDir, file)
  if (!fs.existsSync(full)) {
    throw new Error(`Missing private font ${full}. Copy the official fonts into assets/private/fonts or provide a public fallback build.`)
  }
  return `data:font/woff2;base64,${fs.readFileSync(full).toString('base64')}`
}

const fontCss = publicBuild
  ? ''
  : fontFaces.map(face => {
      const feature = face.features ? `;font-feature-settings:${face.features}` : ''
      return `@font-face{font-family:"${face.family}";src:url(${dataUri(face.file)}) format("woff2");font-weight:${face.weight};font-style:${face.style};font-display:swap${feature}}`
    }).join('\n')

const themeCss = fs.readFileSync(path.join(root, 'src', 'theme.css'), 'utf8')
const css = `${fontCss}\n${themeCss}`
const tokens = JSON.parse(fs.readFileSync(path.join(root, 'src', 'tokens.json'), 'utf8'))
const clientSource = fs.readFileSync(path.join(root, 'src', 'client.js'), 'utf8')

const client = clientSource
  .replace('__CSS__', JSON.stringify(css))
  .replace('__TOKEN_OVERRIDES__', JSON.stringify(tokens))
  .replace('__CLAUDE_SPARK__', JSON.stringify(spark))
  .replace('__CLAUDE_PROFILE_NAME__', JSON.stringify(profileName))
  .replace('__CLAWD_PRIVATE_STRIPS__', JSON.stringify(privateClawdStrips))
  .replace('__DEV_DIAGNOSTICS__', process.env.CLAUDE_SKIN_DIAGNOSTICS === '1' ? 'true' : 'false')

fs.mkdirSync(outDir, { recursive: true })
fs.writeFileSync(path.join(outDir, 'client.js'), client)
const fontNote = publicBuild ? 'public fallback, no private fonts' : `${fontFaces.length} font faces`
const logoNote = usingPrivateSpark ? 'private Claude Spark logo' : 'CC0 Simple Icons fallback logo'
const clawdNote = privateClawdStrips
  ? `private 1:1 Clawd strips (${Object.keys(privateClawdStrips).length} clips) + programmatic 48x36 engine`
  : 'programmatic 48x36 fine-pixel Clawd'
console.log(`built ${path.relative(root, path.join(outDir, 'client.js'))} (${Buffer.byteLength(client)} bytes, ${fontNote}; ${logoNote}; ${clawdNote})`)
