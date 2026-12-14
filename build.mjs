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
  .replace('__DEV_DIAGNOSTICS__', process.env.CLAUDE_SKIN_DIAGNOSTICS === '1' ? 'true' : 'false')

fs.mkdirSync(outDir, { recursive: true })
fs.writeFileSync(path.join(outDir, 'client.js'), client)
const fontNote = publicBuild ? 'public fallback, no private fonts' : `${fontFaces.length} font faces`
console.log(`built ${path.relative(root, path.join(outDir, 'client.js'))} (${Buffer.byteLength(client)} bytes, ${fontNote})`)
