import React from 'react'
import CodeBlockClient from './CodeBlockClient'

interface CodeBlockProps {
  code?: string
  language?: string
  filename?: string
}

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

/**
 * Lightweight zero-dependency syntax highlighter for common web languages.
 * Avoids Turbopack WASM/symlink issues on Windows and ships zero extra JS to the client.
 */
function highlightCode(source: string, language: string): string {
  const escaped = escapeHtml(source)
  if (language === 'text' || language === 'plain' || language === 'plaintext') {
    return `<pre><code>${escaped}</code></pre>`
  }

  const tokenRegex =
    /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|#[^\n]*|&quot;(?:\\.|[^&]|&(?!quot;))*?&quot;|&#39;(?:\\.|[^&]|&(?!#39;))*?&#39;|`(?:\\.|[^`])*?`|\b(?:import|export|from|default|const|let|var|function|return|async|await|if|else|for|of|in|while|switch|case|break|continue|try|catch|finally|throw|new|class|extends|implements|interface|type|enum|true|false|null|undefined|void|typeof|as|SELECT|FROM|WHERE|INSERT|UPDATE|DELETE|JOIN|ORDER|BY|LIMIT|GROUP|CREATE|TABLE|AS|AND|OR|NOT|def|elif|pass|lambda|with|yield)\b|\b\d+(?:\.\d+)?\b)/g

  const highlighted = escaped.replace(tokenRegex, (match) => {
    if (match.startsWith('//') || match.startsWith('/*') || (language === 'bash' || language === 'python' || language === 'yaml' || language === 'dockerfile') && match.startsWith('#')) {
      return `<span style="color:#6e7681;font-style:italic">${match}</span>`
    }
    if (match.startsWith('&quot;') || match.startsWith('&#39;') || match.startsWith('`')) {
      return `<span style="color:#a5d6ff">${match}</span>`
    }
    if (/^\d/.test(match)) {
      return `<span style="color:#79c0ff">${match}</span>`
    }
    if (/^(true|false|null|undefined)$/.test(match)) {
      return `<span style="color:#79c0ff">${match}</span>`
    }
    return `<span style="color:#ff7b72">${match}</span>`
  })

  return `<pre><code>${highlighted}</code></pre>`
}

export default function CodeBlock({
  code = '',
  language = 'text',
  filename,
}: CodeBlockProps) {
  const safeLang = (language || 'text').toLowerCase()
  const highlightedHtml = highlightCode(code, safeLang)

  return (
    <CodeBlockClient
      code={code}
      language={safeLang}
      filename={filename}
      highlightedHtml={highlightedHtml}
    />
  )
}
