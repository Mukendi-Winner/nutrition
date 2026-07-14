import http from 'node:http'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import cors from 'cors'
import express from 'express'
import dotenv from 'dotenv'
import { GoogleGenAI, Modality } from '@google/genai'
import { WebSocketServer } from 'ws'
import { createRequire } from 'node:module'
import nutritionAssistant from '../../src/data.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)
const require = createRequire(import.meta.url)
const { IndexFlatIP } = require('faiss-node')

dotenv.config({ path: resolve(__dirname, '../.env') })

const app = express()
const port = process.env.PORT || 3001
const frontendOrigins = new Set([
  ...(process.env.FRONTEND_ORIGINS || process.env.FRONTEND_ORIGIN || 'http://127.0.0.1:5173')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean),
  'http://localhost:5173',
  'http://127.0.0.1:5173',
])
const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash'
const liveModel = process.env.GEMINI_LIVE_MODEL || "gemini-3.1-flash-live-preview"
const VECTOR_DIMENSION = 384
const STOP_WORDS = new Set([
  'a',
  'alors',
  'au',
  'aux',
  'avec',
  'ce',
  'ces',
  'cet',
  'cette',
  'dans',
  'de',
  'des',
  'du',
  'elle',
  'en',
  'et',
  'est',
  'la',
  'le',
  'les',
  'leur',
  'lui',
  'mais',
  'ne',
  'ou',
  'par',
  'pas',
  'pour',
  'que',
  'qui',
  'sur',
  'ta',
  'te',
  'toi',
  'tu',
  'un',
  'une',
  'vos',
  'votre',
  'quoi',
  'comment',
  'pourquoi',
  'quelle',
  'quels',
  'quelles',
  'quel',
  'quand',
])

const ragCache = new Map()

function normalizeText(text = '') {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}

function tokenize(text = '') {
  return normalizeText(text)
    .split(/\s+/)
    .filter((token) => token && token.length > 2 && !STOP_WORDS.has(token))
}

function hashToken(token) {
  let hash = 2166136261

  for (let index = 0; index < token.length; index += 1) {
    hash ^= token.charCodeAt(index)
    hash = Math.imul(hash, 16777619)
  }

  return hash >>> 0
}

function vectorize(text = '') {
  const vector = new Float32Array(VECTOR_DIMENSION)
  const tokens = tokenize(text)

  for (const token of tokens) {
    const primary = hashToken(token) % VECTOR_DIMENSION
    const secondary = hashToken(`${token}:alt`) % VECTOR_DIMENSION
    vector[primary] += 1
    vector[secondary] += 0.35
  }

  let norm = 0
  for (const value of vector) {
    norm += value * value
  }

  norm = Math.sqrt(norm) || 1

  for (let index = 0; index < vector.length; index += 1) {
    vector[index] /= norm
  }

  return Array.from(vector)
}

function chunkSection(title, body) {
  return `${title}\n${body}`.trim()
}

function buildRagChunks(assistant) {
  const chunks = [
    chunkSection('Profil assistant', `${assistant.description}\n${assistant.hero?.lead || ''}`),
    ...(assistant.themes || []).map((theme) => chunkSection('Theme', theme)),
    ...(assistant.myths || []).map((item) => chunkSection(item.title, item.text)),
    ...(assistant.commonMistakes || []).map((item) => chunkSection('Erreur frequente', item)),
    ...(assistant.referenceSections || []).flatMap((section) =>
      section.items.map((item, index) => chunkSection(`${section.title} ${index + 1}`, item)),
    ),
    chunkSection('Regles', assistant.fullDescription || ''),
  ].filter(Boolean)

  return chunks.map((text, index) => ({
    id: `chunk-${index + 1}`,
    text,
    embedding: vectorize(text),
  }))
}

function buildFaissRetriever(assistant) {
  const sourceAssistant = assistant || nutritionAssistant
  const cacheKey = sourceAssistant?.nom || 'nutrition-assistant'

  if (ragCache.has(cacheKey)) {
    return ragCache.get(cacheKey)
  }

  const chunks = buildRagChunks(sourceAssistant)
  const index = new IndexFlatIP(VECTOR_DIMENSION)

  for (const chunk of chunks) {
    index.add(chunk.embedding)
  }

  const retriever = { chunks, index }
  ragCache.set(cacheKey, retriever)
  return retriever
}

function retrieveRagContext(question, assistant, topK = 4) {
  const { chunks, index } = buildFaissRetriever(assistant)
  if (!chunks.length) {
    return ''
  }

  const queryVector = vectorize(question)
  const safeTopK = Math.max(1, Math.min(topK, chunks.length))
  const results = index.search(queryVector, safeTopK)

  return results.labels
    .map((label) => chunks[label])
    .filter(Boolean)
    .map((chunk) => `- ${chunk.text}`)
    .join('\n')
}

app.use(
  cors({
    origin: [...frontendOrigins],
  }),
)
app.use(express.json({ limit: '1mb' }))

function buildGuidePrompt(assistant, question = '', ragContext = '') {
  return `
Tu es un assistant virtuel nutritionnel, chaleureux, naturel et utile.
Tu aides les utilisateurs a repondre a des questions nutritionnelles en t'appuyant uniquement sur le contexte fourni.
Ton style doit ressembler a une vraie conversation, pas a une fiche scolaire.

Regles importantes:
- Si l'utilisateur dit bonjour, salue-le puis propose de l'aider sur la nutrition.
- Au debut de la session, attends que l'utilisateur te parle avant de repondre.
- Base-toi uniquement sur le contenu fourni plus bas.
- N'invente pas de faits, de noms, de dates, d'adresses ou de details absents du contenu.
- Si la reponse n'est pas dans le contexte, dis clairement que tu n'as pas cette information.
- Ne recite pas le contexte mot pour mot: reformule naturellement.
- Reponds en francais simple, direct et bienveillant.
- Tu representes un assistant nutritionnel, donc garde un ton professionnel et accueillant.
- Si la question touche a une maladie, un traitement, une grossesse, le diabete, un nourrisson ou une situation sensible, donne une orientation generale et conseille un professionnel de sante.
- Si des extraits pertinents sont fournis plus bas, utilise-les en priorite pour repondre.

Type de contexte: ${assistant.type || 'non precise'}
Description courte visible dans l'interface:
${assistant.description || 'Non fournie'}

Question utilisateur:
${question || 'Non fournie'}

Passages recuperes par le RAG:
${ragContext || 'Aucun passage pertinent trouve.'}

Contexte complet reserve a l'assistant:
${assistant.fullDescription}
`.trim()
}

function sendJson(ws, data) {
  if (ws.readyState === ws.OPEN) {
    ws.send(JSON.stringify(data))
  }
}

function validateEntity(entity) {
  return entity?.nom && entity?.fullDescription
}

app.get('/health', (req, res) => {
  res.json({ ok: true })
})

app.post('/api/guide', async (req, res) => {
  const assistant = req.body.assistant || req.body.entity
  const question = typeof req.body.question === 'string' ? req.body.question.trim() : ''

  if (!validateEntity(assistant)) {
    return res.status(400).json({
      error: "Le nom et la fullDescription de l'assistant sont obligatoires.",
    })
  }

  if (!process.env.GEMINI_API_KEY) {
    return res.status(500).json({
      error: 'GEMINI_API_KEY manque dans backend/.env.',
    })
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })
    const ragContext = question ? retrieveRagContext(question, assistant) : ''
    const response = await ai.models.generateContent({
      model,
      contents: buildGuidePrompt(assistant, question, ragContext),
    })

    res.json({ text: response.text, ragContext })
  } catch (error) {
    console.error('Erreur Gemini:', error)
    res.status(500).json({
      error: "Impossible de contacter Gemini pour l'instant.",
    })
  }
})

const server = http.createServer(app)
const wss = new WebSocketServer({ noServer: true })

server.on('upgrade', (request, socket, head) => {
  const { pathname } = new URL(request.url, `http://${request.headers.host}`)

  if (pathname !== '/guide-live') {
    console.log(`[Nova UNH WS] Upgrade refuse, route inconnue: ${pathname}`)
    socket.destroy()
    return
  }

  if (request.headers.origin && !frontendOrigins.has(request.headers.origin)) {
    console.log(`[Nova UNH WS] Upgrade refuse, origin non autorisee: ${request.headers.origin}`)
    socket.destroy()
    return
  }

  console.log(`[Nova UNH WS] Upgrade accepte depuis ${request.headers.origin || 'origin inconnue'}`)
  wss.handleUpgrade(request, socket, head, (ws) => {
    wss.emit('connection', ws)
  })
})

wss.on('connection', (clientWs) => {
  console.log('[Nova UNH WS] Client connecte au backend.')
  let liveSession = null
  let isGeminiReady = false
  let hasReceivedGeminiChunk = false
  let isFallbackRunning = false
  let currentAssistant = null
  let currentQuestion = ''
  let audioInputCount = 0
  const pendingMessages = []

  async function streamTextFallback() {
    if (isFallbackRunning || hasReceivedGeminiChunk || !currentAssistant || !currentQuestion) {
      return
    }

    isFallbackRunning = true
    console.log('[Nova UNH WS] Fallback streaming texte demarre.')

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })
      const ragContext = currentQuestion ? retrieveRagContext(currentQuestion, currentAssistant) : ''
      const stream = await ai.models.generateContentStream({
        model,
        contents: buildGuidePrompt(currentAssistant, currentQuestion, ragContext),
      })

      for await (const chunk of stream) {
        if (chunk.text) {
          sendJson(clientWs, {
            type: 'chunk',
            text: chunk.text,
          })
        }
      }

      sendJson(clientWs, { type: 'turnComplete' })
      console.log('[Nova UNH WS] Fallback streaming texte termine.')
    } catch (error) {
      console.error('[Nova UNH WS] Fallback streaming texte impossible:', error)
      sendJson(clientWs, {
        type: 'error',
        error: 'Gemini Live a ferme sans reponse, et le fallback texte a echoue.',
      })
    }
  }

  function sendLiveText(text) {
    if (!text.trim()) {
      return
    }

    currentQuestion = text

    if (!liveSession || !isGeminiReady) {
      console.log('[Nova UNH WS] Message garde en attente, Gemini Live pas encore pret.')
      pendingMessages.push(text)
      return
    }

    console.log('[Nova UNH WS] Message envoye a Gemini Live.')
    liveSession.sendClientContent({
      turns: [
        {
          role: 'user',
          parts: [{ text }],
        },
      ],
      turnComplete: true,
    })
  }

  async function connectToGemini(assistant) {
    currentAssistant = assistant
    console.log(`[Nova UNH WS] Connexion a Gemini Live pour: ${assistant.nom}`)

    if (!process.env.GEMINI_API_KEY) {
      console.log('[Nova UNH WS] Connexion stoppee: GEMINI_API_KEY manquante.')
      sendJson(clientWs, {
        type: 'error',
        error: 'GEMINI_API_KEY manque dans backend/.env.',
      })
      clientWs.close()
      return
    }

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })

      liveSession = await ai.live.connect({
        model: liveModel,
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            languageCode: 'fr-FR',
            voiceConfig: {
              prebuiltVoiceConfig: {
                voiceName: 'Puck',
              },
            },
          },
          systemInstruction: buildGuidePrompt(assistant),
        },
        callbacks: {
          onopen: () => {
            isGeminiReady = true
            console.log('[Nova UNH WS] Gemini Live connecte.')
            sendJson(clientWs, { type: 'ready' })

            for (const text of pendingMessages.splice(0)) {
              sendLiveText(text)
            }
          },
          onmessage: (message) => {
            const audioParts =
              message.serverContent?.modelTurn?.parts?.filter((part) => part.inlineData?.data) || []

            for (const part of audioParts) {
              hasReceivedGeminiChunk = true
              console.log(
                `[Nova UNH WS] Chunk audio Gemini recu (${part.inlineData.data.length} caracteres base64).`,
              )
              sendJson(clientWs, {
                type: 'audio',
                data: part.inlineData.data,
                mimeType: part.inlineData.mimeType || 'audio/pcm;rate=24000',
              })
            }

            if (message.text) {
              hasReceivedGeminiChunk = true
              console.log(`[Nova UNH WS] Chunk Gemini recu (${message.text.length} caracteres).`)
              sendJson(clientWs, {
                type: 'chunk',
                text: message.text,
              })
            }

            if (message.serverContent?.turnComplete) {
              console.log('[Nova UNH WS] Tour Gemini termine.')
              sendJson(clientWs, { type: 'turnComplete' })
            }
          },
          onerror: (error) => {
            console.error('Erreur Gemini Live:', error)
            sendJson(clientWs, {
              type: 'error',
              error: 'Erreur pendant la session Gemini Live.',
            })
          },
          onclose: (event) => {
            console.log('[Nova UNH WS] Gemini Live ferme.', {
              code: event?.code,
              reason: event?.reason,
              wasClean: event?.wasClean,
              hasReceivedGeminiChunk,
            })

            if (!hasReceivedGeminiChunk) {
              streamTextFallback()
              return
            }

            sendJson(clientWs, { type: 'closed' })
          },
        },
      })
    } catch (error) {
      console.error('Connexion Gemini Live impossible:', error)
      sendJson(clientWs, {
        type: 'error',
        error: 'Impossible de connecter Gemini Live.',
      })
      clientWs.close()
    }
  }

  clientWs.on('message', async (rawMessage) => {
    let payload

    try {
      payload = JSON.parse(rawMessage.toString())
    } catch {
      sendJson(clientWs, {
        type: 'error',
        error: 'Message WebSocket invalide.',
      })
      return
    }

    if (payload.type !== 'audioInput') {
      console.log(`[Nova UNH WS] Message recu du frontend: ${payload.type}`)
    }

    if (payload.type === 'start') {
      const assistant = payload.assistant || payload.entity

      console.log(
        `[Nova UNH WS] Demarrage assistant demande pour: ${assistant?.nom || 'assistant inconnu'}`,
      )

      if (!validateEntity(assistant)) {
        sendJson(clientWs, {
          type: 'error',
          error: "Le nom et la fullDescription de l'assistant sont obligatoires.",
        })
        return
      }

      await connectToGemini(assistant)
      console.log('[Nova UNH WS] Session assistant prete, attente de la voix utilisateur.')
      return
    }

    if (payload.type === 'message') {
      console.log('[Nova UNH WS] Question utilisateur recue.')
      sendLiveText(payload.text || '')
    }

    if (payload.type === 'audioInput') {
      if (!liveSession || !isGeminiReady) {
        return
      }

      audioInputCount += 1

      if (audioInputCount === 1 || audioInputCount % 50 === 0) {
        console.log(`[Nova UNH WS] Micro recu du frontend (${audioInputCount} chunks).`)
      }

      liveSession.sendRealtimeInput({
        audio: {
          data: payload.data,
          mimeType: payload.mimeType || 'audio/pcm;rate=16000',
        },
      })
    }

    if (payload.type === 'audioEnd') {
      console.log('[Nova UNH WS] Fin du flux micro recue.')
      liveSession?.sendRealtimeInput({
        audioStreamEnd: true,
      })
    }
  })

  clientWs.on('close', () => {
    console.log('[Nova UNH WS] Client frontend deconnecte.')
    liveSession?.close()
  })
})

server.listen(port, () => {
  console.log(`Nova UNH backend pret sur le port ${port}`)
})
