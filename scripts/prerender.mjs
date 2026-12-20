#!/usr/bin/env node
/**
 * Pré-renderização (SSG): injeta o HTML do React dentro do dist/index.html.
 * Roda no fim do `npm run build`.
 */
import fs from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const root = path.resolve(import.meta.dirname, '..')
const ssrDir = path.join(root, 'dist-ssr')
const indexFile = path.join(root, 'dist', 'index.html')

const entry = (await fs.readdir(ssrDir)).find((f) => /^entry-server\.m?js$/.test(f))
if (!entry) throw new Error('entry-server.js não encontrado em dist-ssr/')

const { render } = await import(pathToFileURL(path.join(ssrDir, entry)).href)
const appHtml = await render()
// Proteção: nada de scripts inline (a CSP do .htaccess bloquearia) nem seções incompletas
const problems = [
  [/<!--\$\?-->|<template id="B:/, 'seção pendente (Suspense não resolvido)'],
  [/<script(?![^>]*type="application\/ld\+json")[^>]*>[^<]+<\/script>/, 'script inline'],
].filter(([re]) => re.test(appHtml))
if (problems.length) throw new Error('[prerender] HTML inválido: ' + problems.map((p) => p[1]).join(', '))

const html = await fs.readFile(indexFile, 'utf8')
const marker = '<div id="root"></div>'
if (!html.includes(marker)) throw new Error('marcador <div id="root"></div> não encontrado no dist/index.html')

await fs.writeFile(indexFile, html.replace(marker, `<div id="root">${appHtml}</div>`))
await fs.rm(ssrDir, { recursive: true, force: true })
console.log(`[prerender] index.html pré-renderizado (${(appHtml.length / 1024).toFixed(0)} KB de HTML)`)
